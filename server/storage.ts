import { orders, otps, reports, type Order, type InsertOrder, type Otp, type Report, type InsertReport } from "@shared/schema";
import { db } from "./db";
import { eq, and, gt } from "drizzle-orm";

export interface IStorage {
  // Orders
  getOrder(orderId: string): Promise<Order | undefined>;
  createOrder(order: InsertOrder): Promise<Order>;
  updateOrderStatus(id: number, status: string): Promise<Order>;

  // OTPs
  createOtp(email: string, code: string, ttlSeconds: number): Promise<Otp>;
  getValidOtp(email: string, code: string): Promise<Otp | undefined>;
  markOtpVerified(id: number): Promise<void>;

  // Reports
  createReport(report: InsertReport): Promise<Report>;
  getReportsByOrderId(orderId: string): Promise<Report[]>;
  getReport(id: number): Promise<Report | undefined>;
}

export class DatabaseStorage implements IStorage {
  // Orders
  async getOrder(orderId: string): Promise<Order | undefined> {
    const [order] = await db.select().from(orders).where(eq(orders.orderId, orderId));
    return order;
  }

  async createOrder(order: InsertOrder): Promise<Order> {
    const [newOrder] = await db.insert(orders).values(order).returning();
    return newOrder;
  }

  async updateOrderStatus(id: number, status: string): Promise<Order> {
    const [updated] = await db.update(orders)
      .set({ status })
      .where(eq(orders.id, id))
      .returning();
    return updated;
  }

  // OTPs
  async createOtp(email: string, code: string, ttlSeconds: number): Promise<Otp> {
    const expiresAt = new Date(Date.now() + ttlSeconds * 1000);
    const [otp] = await db.insert(otps).values({
      email,
      code,
      expiresAt,
      verified: false
    }).returning();
    return otp;
  }

  async getValidOtp(email: string, code: string): Promise<Otp | undefined> {
    const [otp] = await db.select().from(otps).where(
      and(
        eq(otps.email, email),
        eq(otps.code, code),
        eq(otps.verified, false),
        gt(otps.expiresAt, new Date())
      )
    );
    return otp;
  }

  async markOtpVerified(id: number): Promise<void> {
    await db.update(otps).set({ verified: true }).where(eq(otps.id, id));
  }

  // Reports
  async createReport(report: InsertReport): Promise<Report> {
    const [newReport] = await db.insert(reports).values(report).returning();
    return newReport;
  }

  async getReportsByOrderId(orderId: string): Promise<Report[]> {
    return db.select().from(reports).where(eq(reports.orderId, orderId));
  }

  async getReport(id: number): Promise<Report | undefined> {
    const [report] = await db.select().from(reports).where(eq(reports.id, id));
    return report;
  }
}

export const storage = new DatabaseStorage();
