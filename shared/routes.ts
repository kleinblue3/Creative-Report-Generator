import { z } from "zod";
import { insertOrderSchema, verifyOtpSchema, generateReportSchema, reports } from "./schema";

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  unauthorized: z.object({
    message: z.string(),
  }),
  serverError: z.object({
    message: z.string(),
  }),
};

export const api = {
  webhook: {
    orderReceived: {
      method: "POST" as const,
      path: "/webhook/order-received" as const,
      input: z.object({
        order_id: z.string(),
        email: z.string().email(),
        source: z.string().optional(),
        raw_payload: z.record(z.any()).optional(),
      }),
      responses: {
        200: z.object({ status: z.literal("ok") }),
        400: errorSchemas.validation,
      },
    },
  },
  auth: {
    sendOtp: {
      method: "POST" as const,
      path: "/api/auth/send-otp" as const,
      input: z.object({
        email: z.string().email(),
        orderId: z.string().optional(), // If provided, validates order exists
      }),
      responses: {
        200: z.object({ status: z.literal("sent"), ttl: z.number() }),
        400: errorSchemas.validation,
        404: errorSchemas.notFound,
      },
    },
    verifyOtp: {
      method: "POST" as const,
      path: "/api/auth/verify-otp" as const,
      input: verifyOtpSchema,
      responses: {
        200: z.object({ status: z.literal("ok"), token: z.string() }), // Returns a session token (mock JWT)
        400: errorSchemas.validation,
        401: errorSchemas.unauthorized,
      },
    },
  },
  reports: {
    generate: {
      method: "POST" as const,
      path: "/api/reports/generate" as const,
      input: generateReportSchema,
      responses: {
        200: z.object({
          status: z.literal("success"),
          report: z.custom<typeof reports.$inferSelect>(),
        }),
        400: errorSchemas.validation,
        401: errorSchemas.unauthorized,
        500: errorSchemas.serverError,
      },
    },
    list: {
        method: "GET" as const,
        path: "/api/reports" as const,
        responses: {
            200: z.array(z.custom<typeof reports.$inferSelect>()),
            401: errorSchemas.unauthorized
        }
    },
    get: {
      method: "GET" as const,
      path: "/api/reports/:id" as const,
      responses: {
        200: z.custom<typeof reports.$inferSelect>(),
        404: errorSchemas.notFound,
        401: errorSchemas.unauthorized,
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      url = url.replace(`:${key}`, String(value));
    });
  }
  return url;
}
