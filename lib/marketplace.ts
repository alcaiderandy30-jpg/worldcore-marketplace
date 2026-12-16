import { sql } from "@/lib/db";

export type Product = {
  id: string; title: string; slug: string; description: string; price: string;
  currency: string; condition: string; stock_quantity: number; seller_name: string;
  verification_status: string; category_name: string | null; country_code: string | null;
};

export async function getProducts(search = ""): Promise<Product[]> {
  const term = `%${search.trim().slice(0, 80)}%`;
  return await sql`
    SELECT p.id, p.title, p.slug, p.description, p.price::text, p.currency,
      p.condition, p.stock_quantity, sp.display_name AS seller_name,
      sp.verification_status, c.name AS category_name, p.country_code
    FROM public.worldcore_products p
    JOIN public.worldcore_seller_profiles sp ON sp.user_id = p.seller_id
    LEFT JOIN public.worldcore_categories c ON c.id = p.category_id
    WHERE p.status = 'active' AND p.moderation_status = 'approved'
      AND (p.title ILIKE ${term} OR p.description ILIKE ${term} OR COALESCE(c.name,'') ILIKE ${term})
    ORDER BY p.created_at DESC
    LIMIT 48
  ` as Product[];
}
