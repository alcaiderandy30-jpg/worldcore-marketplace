import { requireUser } from "@/lib/session";
import { redirect } from "next/navigation";
import { sql } from "@/lib/db";
import { moderateProduct } from "@/app/actions";
import { ShieldCheck, AlertTriangle } from "lucide-react";

export const dynamic = "force-dynamic";
export default async function ModerationPage() {
  const user = await requireUser();
  if (!user?.email) redirect("/auth/sign-in");
  const admins = (process.env.WORLDCORE_ADMIN_EMAILS || "").split(",").map(x=>x.trim().toLowerCase()).filter(Boolean);
  if (!admins.includes(user.email.toLowerCase())) return <main className="mx-auto max-w-3xl px-5 py-20"><div className="glass rounded-3xl p-8 text-center"><AlertTriangle className="mx-auto h-10 w-10 text-amber-300"/><h1 className="mt-4 text-2xl font-bold">Admin access only</h1><p className="mt-2 text-sm text-slate-400">This account is not on the Worldcore admin allowlist.</p></div></main>;
  const pending = await sql`
    SELECT p.id, p.title, p.description, p.price::text, p.currency, p.created_at,
      sp.display_name AS seller_name
    FROM public.worldcore_products p
    JOIN public.worldcore_seller_profiles sp ON sp.user_id = p.seller_id
    WHERE p.moderation_status = 'pending'
    ORDER BY p.created_at ASC LIMIT 100
  `;
  return <main className="mx-auto max-w-6xl px-5 py-12">
    <p className="text-xs font-bold tracking-[.22em] text-cyan-200">TRUST & SAFETY</p><h1 className="mt-2 text-4xl font-black">Listing moderation</h1><p className="mt-2 text-slate-400">Review pending listings before they appear publicly.</p>
    <div className="mt-8 space-y-4">{pending.map((p:any)=><article key={p.id} className="glass rounded-2xl p-6"><div className="flex flex-wrap justify-between gap-3"><div><h2 className="text-lg font-bold">{p.title}</h2><p className="mt-1 text-xs text-slate-400">Seller: {p.seller_name} · {p.currency} {p.price}</p></div><span className="h-fit rounded-full border border-amber-200/20 px-3 py-1 text-xs text-amber-200">Pending review</span></div><p className="mt-4 whitespace-pre-wrap text-sm leading-6 text-slate-300">{p.description}</p><div className="mt-5 flex flex-wrap gap-2">{["approved","flagged","rejected"].map(decision=><form key={decision} action={moderateProduct}><input type="hidden" name="productId" value={p.id}/><input type="hidden" name="decision" value={decision}/><button className={`rounded-xl border px-4 py-2 text-xs font-semibold ${decision==="approved"?"border-emerald-300/30 text-emerald-200":decision==="rejected"?"border-rose-300/30 text-rose-200":"border-amber-300/30 text-amber-200"}`}>{decision}</button></form>)}</div></article>)}
      {pending.length===0 && <div className="glass rounded-3xl p-12 text-center"><ShieldCheck className="mx-auto h-10 w-10 text-emerald-300"/><p className="mt-4 text-lg font-semibold">No pending listings</p></div>}
    </div>
  </main>;
}
