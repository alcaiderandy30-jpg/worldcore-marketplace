import { Suspense } from "react";
import { getProducts } from "@/lib/marketplace";
import { ProductCard } from "@/app/components/ProductCard";
import { SearchBar } from "@/app/components/SearchBar";
import { Globe2, ShieldCheck, Sparkles, ArrowRight } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function Home({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q = "" } = await searchParams;
  const products = await getProducts(q);
  return <main className="mx-auto max-w-7xl px-5">
    <section className="relative overflow-hidden py-16 md:py-24">
      <div className="pointer-events-none absolute -right-20 top-2 hidden h-[440px] w-[440px] rounded-full border border-cyan-200/10 bg-[radial-gradient(circle_at_40%_35%,rgba(47,220,237,.20),rgba(8,46,72,.12)_42%,transparent_68%)] shadow-[0_0_100px_rgba(30,200,225,.12)] md:block"/>
      <div className="pointer-events-none absolute right-16 top-24 hidden h-[300px] w-[300px] rounded-full border border-cyan-100/20 md:block"/>
      <div className="relative max-w-3xl">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-200/25 bg-cyan-200/5 px-4 py-2 text-xs tracking-wider text-cyan-100"><Sparkles className="h-4 w-4"/> THE NEXT GENERATION MARKETPLACE</div>
        <h1 className="text-5xl font-black leading-[1.06] tracking-tight text-white md:text-7xl">Trade without<br/><span className="neon-text">boundaries.</span></h1>
        <p className="mt-6 max-w-xl text-base leading-7 text-slate-300 md:text-lg">Discover products, connect with sellers, and make more informed decisions with trust and safety built into the journey.</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <a href="#marketplace" className="btn-primary inline-flex items-center gap-2 rounded-full px-6 py-3">Explore marketplace <ArrowRight className="h-4 w-4"/></a>
          <a href="/sell" className="rounded-full border border-cyan-200/30 px-6 py-3 text-sm font-semibold text-cyan-100 hover:bg-cyan-200/10">Start selling</a>
        </div>
        <div className="mt-12 grid max-w-xl grid-cols-3 gap-4">
          <div><ShieldCheck className="mb-2 h-5 w-5 text-cyan-200"/><p className="text-xs font-semibold text-white">Trust-first</p><p className="mt-1 text-[11px] text-slate-500">Safety workflows</p></div>
          <div><Globe2 className="mb-2 h-5 w-5 text-cyan-200"/><p className="text-xs font-semibold text-white">Global vision</p><p className="mt-1 text-[11px] text-slate-500">Built to scale</p></div>
          <div><Sparkles className="mb-2 h-5 w-5 text-cyan-200"/><p className="text-xs font-semibold text-white">AI-assisted</p><p className="mt-1 text-[11px] text-slate-500">Risk signals planned</p></div>
        </div>
      </div>
    </section>
    <section id="marketplace" className="py-8">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs font-bold tracking-[.22em] text-cyan-200">DISCOVER</p><h2 className="mt-2 text-3xl font-bold">Explore the marketplace</h2><p className="mt-2 text-sm text-slate-400">Products approved for public display appear here.</p></div><a href="/sell" className="text-sm text-cyan-200 hover:text-white">List a product →</a></div>
      <Suspense><SearchBar/></Suspense>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map(p=><ProductCard key={p.id} product={p}/>)}
      </div>
      {products.length===0 && <div className="glass mt-6 rounded-3xl px-6 py-16 text-center"><div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-200/10 text-cyan-100"><Globe2/></div><h3 className="text-xl font-semibold">The marketplace is ready for its first listings</h3><p className="mx-auto mt-2 max-w-md text-sm text-slate-400">{q ? "No approved products matched your search." : "Be among the first sellers to introduce products to Worldcore."}</p><a href="/sell" className="btn-primary mt-6 inline-flex rounded-full px-5 py-3 text-sm">Create a listing</a></div>}
    </section>
  </main>;
}
