"use server";

import { revalidatePath } from "next/cache";
import { sql } from "@/lib/db";
import { requireUser } from "@/lib/session";

export async function createProduct(formData: FormData) {
  const user = await requireUser();
  if (!user) throw new Error("Please sign in before listing a product.");

  const title = String(formData.get("title") || "").trim().slice(0, 120);
  const description = String(formData.get("description") || "").trim().slice(0, 4000);
  const price = Number(formData.get("price"));
  const currency = String(formData.get("currency") || "PHP").toUpperCase();
  const condition = String(formData.get("condition") || "new");
  const stock = Math.floor(Number(formData.get("stock") || 1));
  const categorySlug = String(formData.get("category") || "other");

  if (title.length < 3 || description.length < 10) throw new Error("Add a longer title and description.");
  if (!Number.isFinite(price) || price <= 0 || price > 100000000) throw new Error("Enter a valid price.");
  if (!["PHP","USD","EUR","SGD","JPY"].includes(currency)) throw new Error("Unsupported currency.");
  if (!["new","like_new","good","fair","refurbished"].includes(condition)) throw new Error("Invalid condition.");
  if (!Number.isInteger(stock) || stock < 0 || stock > 100000) throw new Error("Invalid stock quantity.");

  const userRows = await sql`SELECT id, name FROM neon_auth."user" WHERE id = ${user.id} LIMIT 1`;
  if (!userRows.length) throw new Error("Your account could not be verified.");

  const displayName = String(user.name || user.email || "Worldcore Seller").slice(0, 80);
  await sql`
    INSERT INTO public.worldcore_seller_profiles (user_id, display_name)
    VALUES (${user.id}, ${displayName})
    ON CONFLICT (user_id) DO NOTHING
  `;

  const categoryRows = await sql`SELECT id FROM public.worldcore_categories WHERE slug = ${categorySlug} LIMIT 1`;
  const slug = `${title.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"").slice(0,70) || "product"}-${crypto.randomUUID().slice(0,8)}`;

  await sql`
    INSERT INTO public.worldcore_products
      (seller_id, category_id, title, slug, description, price, currency, condition, stock_quantity, status, moderation_status)
    VALUES
      (${user.id}, ${categoryRows[0]?.id ?? null}, ${title}, ${slug}, ${description}, ${price}, ${currency}, ${condition}, ${stock}, 'active', 'pending')
  `;

  revalidatePath("/");
  revalidatePath("/dashboard");
  return { ok: true, message: "Your listing was submitted and is awaiting marketplace review." };
}

export async function reportProduct(formData: FormData) {
  const user = await requireUser();
  if (!user) throw new Error("Sign in to report a listing.");
  const productId = String(formData.get("productId") || "");
  const reason = String(formData.get("reason") || "other").slice(0,80);
  const details = String(formData.get("details") || "").slice(0,2000);
  if (!productId) throw new Error("Missing product.");
  await sql`
    INSERT INTO public.worldcore_user_reports (reporter_id, product_id, reason, details)
    VALUES (${user.id}, ${productId}, ${reason}, ${details})
  `;
  return { ok: true };
}


export async function requestOrder(formData: FormData) {
  const user = await requireUser();
  if (!user) throw new Error("Please sign in before requesting an order.");
  const productId = String(formData.get("productId") || "");
  if (!productId) throw new Error("Missing product.");

  const rows = await sql`
    WITH product AS (
      SELECT id, seller_id, title, price, currency
      FROM public.worldcore_products
      WHERE id = ${productId} AND status = 'active'
        AND moderation_status = 'approved' AND stock_quantity > 0
      LIMIT 1
    ),
    new_order AS (
      INSERT INTO public.worldcore_marketplace_orders
        (buyer_id, seller_id, status, currency, subtotal, shipping_amount, total_amount)
      SELECT ${user.id}, p.seller_id, 'pending_payment', p.currency, p.price, 0, p.price
      FROM product p
      WHERE p.seller_id <> ${user.id}
      RETURNING id, currency, subtotal
    ),
    new_item AS (
      INSERT INTO public.worldcore_order_items
        (order_id, product_id, product_title_snapshot, quantity, unit_price, line_total)
      SELECT o.id, p.id, p.title, 1, p.price, p.price
      FROM new_order o CROSS JOIN product p
      RETURNING order_id
    )
    SELECT o.id FROM new_order o JOIN new_item i ON i.order_id = o.id
  `;
  if (!rows.length) throw new Error("This product is unavailable, out of stock, or belongs to your account.");
  revalidatePath("/dashboard");
  return { ok: true, orderId: rows[0].id };
}

export async function moderateProduct(formData: FormData) {
  const user = await requireUser();
  if (!user?.email) throw new Error("Unauthorized.");
  const admins = (process.env.WORLDCORE_ADMIN_EMAILS || "")
    .split(",").map((x) => x.trim().toLowerCase()).filter(Boolean);
  if (!admins.includes(user.email.toLowerCase())) throw new Error("You are not authorized to moderate listings.");

  const productId = String(formData.get("productId") || "");
  const decision = String(formData.get("decision") || "");
  if (!productId || !["approved","rejected","flagged"].includes(decision)) throw new Error("Invalid moderation request.");

  await sql`
    UPDATE public.worldcore_products
    SET moderation_status = ${decision}, updated_at = now(),
        status = CASE WHEN ${decision} = 'approved' THEN 'active' ELSE 'paused' END
    WHERE id = ${productId} AND moderation_status = 'pending'
  `;
  await sql`
    INSERT INTO public.worldcore_audit_events (actor_user_id, event_type, entity_type, entity_id, metadata)
    VALUES (${user.id}, 'product_moderated', 'product', ${productId}, jsonb_build_object('decision', ${decision}))
  `;
  revalidatePath("/admin/moderation");
  revalidatePath("/");
}
