import type { Product } from "@/lib/marketplace";
import { ShieldCheck, Package } from "lucide-react";

export function ProductCard({ product }: { product: Product }) {
  return <a href={`/products/${product.slug}`} className="glass group block overflow-hidden rounded-2xl transition hover:-translate-y-1 hover:border-cyan-300/40">
    <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_40%,rgba(42,190,210,.25),transparent_55%),linear-gradient(145deg,#0c2940,#071321)]">
      <div className="absolute h-32 w-32 rounded-full border border-cyan-200/20 shadow-[0_0_55px_rgba(40,220,240,.12)]"/>
      <Package className="h-14 w-14 text-cyan-100/60 transition group-hover:scale-110 group-hover:text-cyan-100"/>
      <span className="absolute left-3 top-3 rounded-full border border-cyan-200/20 bg-[#041321]/80 px-3 py-1 text-[10px] uppercase tracking-wider text-cyan-100">{product.category_name || "Marketplace"}</span>
    </div>
    <div className="p-4">
      <div className="flex items-start justify-between gap-2"><h3 className="line-clamp-1 font-semibold text-white">{product.title}</h3><span className="whitespace-nowrap text-sm font-bold text-cyan-200">{product.currency} {Number(product.price).toLocaleString()}</span></div>
      <p className="mt-2 line-clamp-2 min-h-10 text-xs leading-5 text-slate-400">{product.description}</p>
      <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-3 text-xs text-slate-400">
        <span className="flex items-center gap-1.5">{product.verification_status === "verified" ? <ShieldCheck className="h-4 w-4 text-emerald-300"/> : <span className="h-1.5 w-1.5 rounded-full bg-amber-300"/>}{product.seller_name}</span>
        <span>{product.country_code || "PH"} · {product.stock_quantity} in stock</span>
      </div>
    </div>
  </a>;
}
