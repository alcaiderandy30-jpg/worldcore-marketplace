"use client";
import { Search } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, useState } from "react";

export function SearchBar() {
  const params = useSearchParams();
  const router = useRouter();
  const [q,setQ] = useState(params.get("q") || "");
  function submit(e: FormEvent) { e.preventDefault(); router.push(q.trim() ? `/?q=${encodeURIComponent(q.trim())}` : "/"); }
  return <form onSubmit={submit} className="flex w-full items-center gap-2 rounded-2xl border border-cyan-300/20 bg-[#03101c]/80 p-2">
    <Search className="ml-2 h-5 w-5 text-cyan-200" />
    <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search products, categories, sellers..." className="min-w-0 flex-1 bg-transparent px-2 py-2 text-sm text-white outline-none placeholder:text-slate-500"/>
    <button className="btn-primary rounded-xl px-5 py-2.5 text-sm">Search</button>
  </form>;
}
