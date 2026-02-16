import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { sendOtpEmail } from "./lib/email";
import { generateBusinessReport } from "./lib/ai";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.SESSION_SECRET || "default-secret-key";

export async function registerRoutes(httpServer: Server, app: Express): Promise<Server> {
  // Webhook
  app.post(api.webhook.orderReceived.path, async (req, res) => {
    try {
      const input = api.webhook.orderReceived.input.parse(req.body);
      
      // Check if order exists
      const existing = await storage.getOrder(input.order_id);
      if (existing) {
        return res.json({ status: "ok" }); // Idempotency
      }

      await storage.createOrder({
        orderId: input.order_id,
        email: input.email,
        status: "paid", // Assuming paid
        rawPayload: input.raw_payload,
      });

      res.json({ status: "ok" });
    } catch (err) {
        console.error("Webhook error:", err);
        res.status(400).json({ message: "Invalid payload" });
    }
  });

  // Auth: Send OTP
  app.post(api.auth.sendOtp.path, async (req, res) => {
    try {
      const input = api.auth.sendOtp.input.parse(req.body);
      const email = input.email;

      // Validate Order ID if provided
      if (input.orderId) {
        const order = await storage.getOrder(input.orderId);
        if (!order || order.email !== email) {
          return res.status(404).json({ message: "Order not found or email mismatch" });
        }
      }

      // Generate OTP
      const code = Math.floor(1000 + Math.random() * 9000).toString();
      await storage.createOtp(email, code, 300); // 5 mins TTL

      // Send Email
      await sendOtpEmail(email, code, input.orderId);

      res.json({ status: "sent", ttl: 300 });
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      res.status(500).json({ message: "Server error" });
    }
  });

  // Auth: Verify OTP
  app.post(api.auth.verifyOtp.path, async (req, res) => {
    try {
      const input = api.auth.verifyOtp.input.parse(req.body);
      const otp = await storage.getValidOtp(input.email, input.code);

      if (!otp) {
        return res.status(401).json({ message: "Invalid or expired code" });
      }

      await storage.markOtpVerified(otp.id);

      // Generate JWT
      const token = jwt.sign({ email: input.email, orderId: input.orderId }, JWT_SECRET, { expiresIn: "1h" });

      res.json({ status: "ok", token });
    } catch (err) {
      res.status(400).json({ message: "Validation error" });
    }
  });

  // Reports: Generate
  app.post(api.reports.generate.path, async (req, res) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const token = authHeader.split(" ")[1];
    try {
      const decoded = jwt.verify(token, JWT_SECRET) as any;
      const orderId = decoded.orderId;

      if (!orderId) {
          // If no orderId in token (e.g. just email verified), deny?
          // For MVP, require orderId
          return res.status(401).json({ message: "No valid order associated with session" });
      }

      const input = api.reports.generate.input.parse(req.body);

      // Generate Report
      const aiContent = await generateBusinessReport(input.idea, input.options?.depth || "short");

      const report = await storage.createReport({
        orderId: orderId,
        idea: input.idea,
        content: aiContent,
        pdfUrl: null, // PDF generation skipped for MVP or needs library
      });

      res.json({ status: "success", report });
    } catch (err) {
      console.error("Report generation error:", err);
      res.status(500).json({ message: "Failed to generate report" });
    }
  });

  // Reports: List
  app.get(api.reports.list.path, async (req, res) => {
      const authHeader = req.headers.authorization;
      if (!authHeader || !authHeader.startsWith("Bearer ")) {
          return res.status(401).json({ message: "Unauthorized" });
      }
      const token = authHeader.split(" ")[1];
      try {
          const decoded = jwt.verify(token, JWT_SECRET) as any;
          const orderId = decoded.orderId;
          if (!orderId) return res.json([]);

          const reports = await storage.getReportsByOrderId(orderId);
          res.json(reports);
      } catch (err) {
          res.status(401).json({ message: "Invalid token" });
      }
  });

  // Seed test order
  const existingOrder = await storage.getOrder("S12345");
  if (!existingOrder) {
    await storage.createOrder({
      orderId: "S12345",
      email: "test@example.com",
      status: "paid",
      rawPayload: {},
    });
    console.log("Seeded test order: S12345 for test@example.com");
  }

  return httpServer;
}
