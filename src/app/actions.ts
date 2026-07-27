"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import {
  adminCreditSchema,
  listingSchema,
  loginSchema,
  messageSchema,
  purchaseSchema,
  ratingSchema,
  reportSchema,
  signUpSchema,
  transferSchema,
} from "@/lib/domain/schemas";
import { slugify } from "@/lib/utils";

async function requireSupabase() {
  const supabase = await createClient();
  if (!supabase) throw new Error("Faltan variables de Supabase para ejecutar esta accion.");
  return supabase;
}

export async function signUpAction(formData: FormData) {
  const input = signUpSchema.parse(Object.fromEntries(formData));
  const supabase = await requireSupabase();
  const { error } = await supabase.auth.signUp({
    email: input.email,
    password: input.password,
    options: {
      data: {
        first_name: input.firstName,
        last_name: input.lastName,
        display_name: input.displayName,
        province: input.province,
        city: input.city,
        account_type: input.accountType,
        accepted_terms_at: new Date().toISOString(),
      },
    },
  });
  if (error) throw new Error(error.message);
  redirect("/panel");
}

export async function loginAction(formData: FormData) {
  const input = loginSchema.parse(Object.fromEntries(formData));
  const supabase = await requireSupabase();
  const { error } = await supabase.auth.signInWithPassword(input);
  if (error) throw new Error(error.message);
  redirect("/panel");
}

export async function resetPasswordAction(formData: FormData) {
  const email = String(formData.get("email") ?? "");
  const supabase = await requireSupabase();
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"}/panel/perfil`,
  });
  if (error) throw new Error(error.message);
  redirect("/login");
}

export async function signOutAction() {
  const supabase = await requireSupabase();
  await supabase.auth.signOut();
  redirect("/");
}

export async function createListingAction(formData: FormData) {
  const input = listingSchema.parse(Object.fromEntries(formData));
  const supabase = await requireSupabase();
  const { data: userData } = await supabase.auth.getUser();
  if (!userData.user) throw new Error("Necesitas iniciar sesion.");

  const { error } = await supabase.from("listings").insert({
    seller_id: userData.user.id,
    category_id: input.categoryId,
    title: input.title,
    slug: `${slugify(input.title)}-${crypto.randomUUID().slice(0, 8)}`,
    description: input.description,
    listing_type: input.listingType,
    price_ci: input.priceCi,
    condition: input.condition,
    modality: input.modality,
    province: input.province,
    city: input.city,
    stock: input.stock,
    tags: input.tags ? input.tags.split(",").map((tag) => tag.trim()).filter(Boolean) : [],
    status: "pending_review",
  });
  if (error) throw new Error(error.message);
  revalidatePath("/panel/publicaciones");
  redirect("/panel/publicaciones");
}

export async function purchaseAction(formData: FormData) {
  const input = purchaseSchema.parse(Object.fromEntries(formData));
  const supabase = await requireSupabase();
  const { error } = await supabase.rpc("rpc_purchase_listing", {
    p_listing_id: input.listingId,
    p_quantity: input.quantity,
    p_idempotency_key: input.idempotencyKey,
  });
  if (error) throw new Error(error.message);
  revalidatePath("/panel/billetera");
  redirect("/panel/compras");
}

export async function transferAction(formData: FormData) {
  const input = transferSchema.parse(Object.fromEntries(formData));
  const supabase = await requireSupabase();
  const { error } = await supabase.rpc("rpc_transfer_credits", {
    p_recipient_id: input.recipientId,
    p_amount_ci: input.amountCi,
    p_concept: input.concept,
    p_idempotency_key: input.idempotencyKey,
  });
  if (error) throw new Error(error.message);
  revalidatePath("/panel/billetera");
  redirect("/panel/billetera");
}

export async function sendMessageAction(formData: FormData) {
  const input = messageSchema.parse(Object.fromEntries(formData));
  const supabase = await requireSupabase();
  const { error } = await supabase.from("messages").insert({
    conversation_id: input.conversationId,
    body: input.body,
  });
  if (error) throw new Error(error.message);
  revalidatePath("/panel/mensajes");
}

export async function createRatingAction(formData: FormData) {
  const input = ratingSchema.parse(Object.fromEntries(formData));
  const supabase = await requireSupabase();
  const { error } = await supabase.from("ratings").insert({
    order_id: input.orderId,
    reviewee_id: input.revieweeId,
    score: input.score,
    comment: input.comment,
  });
  if (error) throw new Error(error.message);
  revalidatePath("/panel/compras");
}

export async function reportAction(formData: FormData) {
  const input = reportSchema.parse(Object.fromEntries(formData));
  const supabase = await requireSupabase();
  const { error } = await supabase.from("reports").insert({
    entity_type: input.entityType,
    entity_id: input.entityId,
    reason: input.reason,
    description: input.description,
  });
  if (error) throw new Error(error.message);
  revalidatePath("/panel/reclamos");
  redirect("/panel/reclamos");
}

export async function adminCreditAction(formData: FormData) {
  const input = adminCreditSchema.parse(Object.fromEntries(formData));
  const supabase = await requireSupabase();
  const { error } = await supabase.rpc("rpc_admin_credit_adjustment", {
    p_user_id: input.userId,
    p_amount_ci: input.amountCi,
    p_operation: input.operation,
    p_reason: input.reason,
    p_idempotency_key: input.idempotencyKey,
  });
  if (error) throw new Error(error.message);
  revalidatePath("/admin/transacciones");
  redirect("/admin/transacciones");
}
