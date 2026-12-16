import { notFound, redirect } from "next/navigation";
import { sql } from "@/lib/db";
import { requireUser } from "@/lib/session";
import { requestOrder } from "@/app/actions";
import { ShieldCheck, PackageCheck, ArrowLeft } from "lucide-react";

export const dynamic = "force-dynamic";
export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const rows = await sql`
    SELECT p.id, p.title, p.description, p.price::text, p.currency, p.condition,
      p.stock_quantity, p.country_code, sp.display_name AS seller_name,
      sp.verification_status, c.name AS category_name
    FROM public.worldcore_products p
    JOIN public.worldcore_seller_profiles sp ON sp.user_id = p.seller_id
    LEFT JOIN public.worldcore_categories c ON c.id = p.category_id
    WHERE p.slug = ${slug} AND p.status = 'active' AND p.moderation_status = 'approved'
    LIMIT 1
  `;
  if (!rows.length) notFound();
  const product = rows[0] as any;
  async function order(formData: FormData) {
    "use server";
    const user = await requireUser();
    if (!user) redirect("/auth/sign-in");
    await requestOrder(formData);
    redirect("/dashboard?order=requested");
  }
  return <main className="mx-auto max-w-6xl px-5 py-12">
    <a href="/" className="mb-7 inline-flex items-center gap-2 text-sm text-cyan-200"><ArrowLeft className="h-4 w-4"/> Back to marketplace</a>
    <div className="grid gap-8 md:grid-cols-2">
      <div className="glass flex min-h-[360px] items-center justify-center rounded-3xl bg-[radial-gradient(circle_at_50%_40%,rgba(42,190,210,.25),transparent_55%),linear-gradient(145deg,#0c2940,#071321)]"><div className="text-center"><div className="mx-auto flex h-40 w-40 items-center justify-center rounded-full border border-cyan-200/20 text-6xl text-cyan-100/70 shadow-[0_0_90px_rgba(40,220,240,.16)]">◈</div><p className="mt-5 text-xs tracking-[.2em] text-cyan-100/60">WORLDCORE PRODUCT</p><p className="mt-2 text-xs text-slate-500">Product image upload coming in the next stage</p></div></div>
      <section className="glass rounded-3xl p-7">
        <p className="text-xs tracking-[.2em] text-cyan-200">{product.category_name || "Marketplace"}</p>
        <h1 className="mt-3 text-3xl font-black">{product.title}</h1>
        <p className="mt-4 text-2xl font-bold text-cyan-200">{product.currency} {Number(product.price).toLocaleString()}</p>
        <p className="mt-6 whitespace-pre-wrap text-sm leading-7 text-slate-300">{product.description}</p>
        <div className="mt-7 space-y-3 border-t border-white/10 pt-5 text-sm text-slate-400">
          <p>Seller: <span className="text-white">{product.seller_name}</span> {product.verification_status==="verified" && <ShieldCheck className="inline h-4 w-4 text-emerald-300"/>}</p>
          <p>Condition: <span className="text-white">{product.condition.replace("_"," ")}</span></p>
          <p>Availability: <span className="text-white">{product.stock_quantity} in stock</span></p>
        </div>
        <form action={order} className="mt-8">
          <input type="hidden" name="productId" value={product.id}/>
          <button className="btn-primary w-full rounded-xl px-6 py-3">Request to buy</button>
        </form>
        <p className="mt-3 text-center text-[11px] leading-5 text-slate-500">This creates an order request only. No payment is collected in this prototype. Payment integration will be added after provider and compliance review.</p>
      </section>
    </div>
  </main>;
}
