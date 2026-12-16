import type { Metadata } from "next";
import { authClient } from "@/lib/auth/client";
import { NeonAuthUIProvider, UserButton } from "@neondatabase/auth-ui";
import "./globals.css";

export const metadata: Metadata = {
  title: "Worldcore Trusted Marketplace",
  description: "Buy globally. Sell confidently. Trade with trust."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <NeonAuthUIProvider authClient={authClient} emailOTP>
          <header className="sticky top-0 z-40 border-b border-cyan-300/10 bg-[#061321]/85 backdrop-blur-xl">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
              <a href="/" className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-300/40 bg-cyan-300/10 text-xl text-cyan-200">◈</span>
                <span><strong className="block tracking-[.18em] text-white">WORLDCORE</strong><small className="text-[10px] tracking-[.22em] text-cyan-200">TRUSTED MARKETPLACE</small></span>
              </a>
              <nav className="hidden items-center gap-7 text-sm text-slate-300 md:flex">
                <a className="hover:text-cyan-200" href="/">Explore</a>
                <a className="hover:text-cyan-200" href="/sell">Sell</a>
                <a className="hover:text-cyan-200" href="/dashboard">Dashboard</a>
              </nav>
              <div className="flex items-center gap-3">
                <a href="/auth/sign-in" className="rounded-full border border-cyan-300/30 px-4 py-2 text-sm text-cyan-100 hover:bg-cyan-300/10">Sign in</a>
                <UserButton size="icon" />
              </div>
            </div>
          </header>
          {children}
          <footer className="mt-20 border-t border-cyan-300/10 py-8 text-center text-xs text-slate-500">
            © {new Date().getFullYear()} Worldcore Trusted Marketplace · Trust is built into every step.
          </footer>
        </NeonAuthUIProvider>
      </body>
    </html>
  );
}
