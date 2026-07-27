import { z } from "zod";
import { sanitizeText } from "@/lib/utils";

const positiveInteger = z.coerce.number().int().positive();

export const signUpSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  firstName: z.string().min(2).max(80).transform((v) => sanitizeText(v, 80)),
  lastName: z.string().min(2).max(80).transform((v) => sanitizeText(v, 80)),
  displayName: z.string().min(2).max(80).transform((v) => sanitizeText(v, 80)),
  province: z.string().min(2).max(80).transform((v) => sanitizeText(v, 80)),
  city: z.string().min(2).max(80).transform((v) => sanitizeText(v, 80)),
  accountType: z.enum(["persona", "emprendimiento", "comercio"]),
  terms: z.literal("on"),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export const listingSchema = z.object({
  title: z.string().min(4).max(120).transform((v) => sanitizeText(v, 120)),
  description: z.string().min(20).max(2500).transform((v) => sanitizeText(v, 2500)),
  categoryId: z.string().uuid(),
  listingType: z.enum(["product", "service"]),
  priceCi: positiveInteger.max(1_000_000),
  condition: z.enum(["new", "used", "not_applicable"]),
  modality: z.enum(["presencial", "a_domicilio", "remoto", "retiro"]),
  province: z.string().min(2).max(80).transform((v) => sanitizeText(v, 80)),
  city: z.string().min(2).max(80).transform((v) => sanitizeText(v, 80)),
  stock: z.coerce.number().int().min(0).max(10000),
  tags: z.string().max(240).optional().transform((v) => v ? sanitizeText(v, 240) : ""),
});

export const transferSchema = z.object({
  recipientId: z.string().uuid(),
  amountCi: positiveInteger.max(1_000_000),
  concept: z.string().min(3).max(180).transform((v) => sanitizeText(v, 180)),
  idempotencyKey: z.string().uuid(),
});

export const purchaseSchema = z.object({
  listingId: z.string().uuid(),
  quantity: positiveInteger.max(100),
  idempotencyKey: z.string().uuid(),
});

export const messageSchema = z.object({
  conversationId: z.string().uuid(),
  body: z.string().min(1).max(1000).transform((v) => sanitizeText(v, 1000)),
});

export const ratingSchema = z.object({
  orderId: z.string().uuid(),
  revieweeId: z.string().uuid(),
  score: z.coerce.number().int().min(1).max(5),
  comment: z.string().max(800).optional().transform((v) => v ? sanitizeText(v, 800) : ""),
});

export const reportSchema = z.object({
  entityType: z.enum(["listing", "user", "message", "order"]),
  entityId: z.string().uuid(),
  reason: z.string().min(3).max(120).transform((v) => sanitizeText(v, 120)),
  description: z.string().min(10).max(1500).transform((v) => sanitizeText(v, 1500)),
});

export const adminCreditSchema = z.object({
  userId: z.string().uuid(),
  amountCi: positiveInteger.max(5_000_000),
  operation: z.enum(["admin_credit", "admin_debit", "adjustment"]),
  reason: z.string().min(10).max(300).transform((v) => sanitizeText(v, 300)),
  idempotencyKey: z.string().uuid(),
});
