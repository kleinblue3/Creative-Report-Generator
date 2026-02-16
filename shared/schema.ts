import { pgTable, text, serial, integer, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  orderId: text("order_id").notNull().unique(),
  email: text("email").notNull(),
  status: text("status").notNull().default("pending"), // pending, paid, fulfilled
  rawPayload: jsonb("raw_payload"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const otps = pgTable("otps", {
  id: serial("id").primaryKey(),
  email: text("email").notNull(),
  code: text("code").notNull(),
  expiresAt: timestamp("expires_at").notNull(),
  verified: boolean("verified").default(false),
});

export const reports = pgTable("reports", {
  id: serial("id").primaryKey(),
  orderId: text("order_id").notNull(), // Link to orders.orderId
  idea: text("idea").notNull(),
  content: jsonb("content").notNull(), // The AI generated report
  pdfUrl: text("pdf_url"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Zod Schemas
export const insertOrderSchema = createInsertSchema(orders).omit({ id: true, createdAt: true, status: true });
export const insertOtpSchema = createInsertSchema(otps).omit({ id: true, verified: true });
export const insertReportSchema = createInsertSchema(reports).omit({ id: true, createdAt: true, pdfUrl: true });

// Types
export type Order = typeof orders.$inferSelect;
export type InsertOrder = z.infer<typeof insertOrderSchema>;
export type Otp = typeof otps.$inferSelect;
export type Report = typeof reports.$inferSelect;
export type InsertReport = z.infer<typeof insertReportSchema>;

// API Payload Types
export const verifyOtpSchema = z.object({
  email: z.string().email("请输入有效的邮箱地址"),
  code: z.string().length(4, "验证码必须是4位数字"),
  orderId: z.string().optional(), // Optional if we just want to verify email for existing session
});

export const generateReportSchema = z.object({
  idea: z.string().min(10, "创意描述至少需要10个字").max(2000, "创意描述不能超过2000个字"),
  options: z.object({
    depth: z.enum(["short", "detailed"]).default("short"),
  }).optional(),
});
