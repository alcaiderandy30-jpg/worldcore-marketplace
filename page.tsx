import { requireUser } from "@/lib/session";
import { redirect } from "next/navigation";
import { createProduct } from "@/app/actions";
import { sql } from "@/lib/db";
import { UploadCloud, ShieldCheck } from "lucide-react";

export const dynamic = "force-dynamic";
export default async function SellPage() {
  const user = await requireUser();
  if (!user) redirect("/auth/sign-in");
  const categories = await sql`SELECT name, slug FROM public.worldcore_categories ORDER BY name`;
  return <main className="mx-auto max-w-4xl px-5 py-12">
    <div className="mb-8"><p className="text-xs font-bold tracking-[.22em] text-cyan-200">SELL ON WORLDCORE</p><h1 className="mt-2 text-4xl font-black">Create a product listing</h1><p className="mt-3 text-slate-400">Give buyers clear, accurate information about your product.</p></div>
    <form action={createProduct} className="glass grid gap-5 rounded-3xl p-6 md:grid-cols-2 md:p-8">
      <label className="md:col-span-2"><span className="mb-2 block text-sm text-slate-300">Product title</span><input className="field" name="title" required minLength={3} maxLength={120} placeholder="e.g. Wireless noise-cancelling headphones"/></label>
      <label className="md:col-span-2"><span className="mb-2 block text-sm text-slate-300">Description</span><textarea className="field min-h-32" name="description" required minLength={10} maxLength={4000} placeholder="Describe condition, features, included items and any important details."/></label>
      <label><span className="mb-2 block text-sm text-slate-300">Price</span><input className="field" type="number" name="price" min="0.01" step="0.01" required placeholder="0.00"/></label>
      <label><span className="mb-2 block text-sm text-slate-300">Currency</span><select className="field" name="currency"><option>PHP</option><option>USD</option><option>EUR</option><option>SGD</option><option>JPY</option></select></label>
      <label><span className="mb-2 block text-sm text-slate-300">Category</span><select className="field" name="category">{categories.map((c:any)=><option key={c.slug} value={c.slug}>{c.name}</option>)}</select></label>
      <label><span className="mb-2 block text-sm text-slate-300">Product condition</span><select className="field" name="condition"><option value="new">New</option><option value="like_new">Like new</option><option value="good">Good</option><option value="fair">Fair</option><option value="refurbished">Refurbished</option></select></label>
      <label><span className="mb-2 block text-sm text-slate-300">Stock quantity</span><input className="field" type="number" name="stock" min="0" step="1" defaultValue="1"/></label>
      <div className="rounded-2xl border border-cyan-200/15 bg-cyan-200/5 p-4 md:col-span-2"><div className="flex items-center gap-2 text-sm font-semibold text-cyan-100"><ShieldCheck className="h-4 w-4"/> Marketplace review</div><p className="mt-2 text-xs leading-5 text-slate-400">New listings are stored as pending review and are not publicly visible until approved by a moderator. Product photo uploads and payment processing are not enabled in this initial build.</p></div>
      <button className="btn-primary inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 md:col-span-2"><UploadCloud className="h-4 w-4"/> Submit listing for review</button>
    </form>
  </main>;
}
