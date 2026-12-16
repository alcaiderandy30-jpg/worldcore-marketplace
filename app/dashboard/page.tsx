import { requireUser } from "@/lib/session";
import { redirect } from "next/navigation";
import { sql } from "@/lib/db";
import { Package, ShieldCheck, Clock3 } from "lucide-react";

export const dynamic = "force-dynamic";
export default async function Dashboard() {
  const user = await requireUser();
  if (!user) redirect("/auth/sign-in");
  const products = await sql`
    SELECT id, title, price::text, currency, status, moderation_status, created_at
    FROM public.worldcore_products WHERE seller_id = ${user.id}
    ORDER BY created_at DESC LIMIT 50
  `;
  const orders = await sql`
    SELECT id, status, total_amount::text, currency, created_at
    FROM public.worldcore_marketplace_orders
    WHERE buyer_id = ${user.id} OR seller_id = ${user.id}
    ORDER BY created_at DESC LIMIT 20
  `;
  return <main className="mx-auto max-w-7xl px-5 py-12">
    <p className="text-xs font-bold tracking-[.22em] text-cyan-200">YOUR WORLDCORE</p><h1 className="mt-2 text-4xl font-black">Dashboard</h1><p className="mt-2 text-slate-400">Welcome, {user.name || user.email}.</p>
    <div className="mt-8 grid gap-4 md:grid-cols-3">
      <div className="glass rounded-2xl p-5"><Package className="mb-3 text-cyan-200"/><p className="text-sm text-slate-400">Your listings</p><p className="mt-1 text-3xl font-bold">{products.length}</p></div>
      <div className="glass rounded-2xl p-5"><Clock3 className="mb-3 text-amber-200"/><p className="text-sm text-slate-400">Awaiting review</p><p className="mt-1 text-3xl font-bold">{products.filter((p:any)=>p.moderation_status==="pending").length}</p></div>
      <div className="glass rounded-2xl p-5"><ShieldCheck className="mb-3 text-emerald-200"/><p className="text-sm text-slate-400">Orders</p><p className="mt-1 text-3xl font-bold">{orders.length}</p></div>
    </div>
    <section className="glass mt-8 rounded-3xl p-6"><div className="flex items-center justify-between"><h2 className="text-xl font-bold">Your product listings</h2><a href="/sell" className="text-sm text-cyan-200">+ Add product</a></div>
      {products.length===0 ? <p className="py-12 text-center text-sm text-slate-400">You have not listed any products yet.</p> : <div className="mt-5 divide-y divide-white/5">{products.map((p:any)=><div key={p.id} className="flex flex-wrap items-center justify-between gap-3 py-4"><div><p className="font-semibold">{p.title}</p><p className="mt-1 text-xs text-slate-500">{p.currency} {p.price}</p></div><span className="rounded-full border border-cyan-200/20 px-3 py-1 text-xs text-cyan-100">{p.moderation_status}</span></div>)}</div>}
    </section>
    <section className="glass mt-6 rounded-3xl p-6"><h2 className="text-xl font-bold">Recent orders</h2><p className="mt-2 text-sm text-slate-400">Order creation and payment checkout will be connected in the next development stage.</p>{orders.length===0 && <p className="py-8 text-center text-sm text-slate-500">No orders yet.</p>}</section>
  </main>;
}
