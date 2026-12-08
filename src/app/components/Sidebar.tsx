"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  const isHomeActive = pathname === "/";
  const isServicesActive = pathname === "/services" || pathname.startsWith("/services/");
  const isClientsActive = pathname === "/clients" || pathname.startsWith("/clients/");

  return (
    <>
      <aside className="hidden md:flex sticky top-0 h-dvh flex-col w-64 bg-[#0D131F]/90 backdrop-blur-xl border-r border-slate-800/80 p-6 space-y-8 shrink-0">
      {/* Brand */}
      <div className="flex items-center gap-3 px-2">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-slate-950 font-black shadow-lg shadow-amber-500/20">
          <svg className="w-6 h-6 text-slate-950" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="6" cy="6" r="3" />
            <circle cx="6" cy="18" r="3" />
            <line x1="20" y1="4" x2="8.12" y2="15.88" />
            <line x1="14.47" y1="14.48" x2="20" y2="20" />
            <line x1="8.12" y1="8.12" x2="12" y2="12" />
          </svg>
        </div>
        <div>
          <h2 className="text-xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
            BarberFlow
          </h2>
          <p className="text-xs font-medium text-amber-400/90 tracking-wide uppercase">
            Gestão Premium
          </p>
        </div>
      </div>

      {/* Menu */}
      <div className="flex-1 space-y-1">
        <p className="px-3 text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
          Menu Principal
        </p>

        <nav className="space-y-1.5">
          <Link
            href="/"
            className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-all duration-200 ${
              isHomeActive
                ? "bg-gradient-to-r from-amber-500/15 to-transparent text-amber-300 font-semibold border-l-2 border-amber-500"
                : "text-slate-400 hover:text-slate-100 hover:bg-slate-800/50"
            }`}
          >
            <svg
              className={`w-5 h-5 shrink-0 ${isHomeActive ? "text-amber-400" : "text-slate-400"}`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            <span className="text-sm">Início</span>
          </Link>

          <Link
            href="/services"
            className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-all duration-200 ${
              isServicesActive
                ? "bg-gradient-to-r from-amber-500/15 to-transparent text-amber-300 font-semibold border-l-2 border-amber-500"
                : "text-slate-400 hover:text-slate-100 hover:bg-slate-800/50"
            }`}
          >
            <svg
              className={`w-5 h-5 shrink-0 ${isServicesActive ? "text-amber-400" : "text-slate-400"}`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.879 2.879a3 3 0 11-4.242-4.242L10.757 10.757m0 0l-2.878-2.878a3 3 0 114.242-4.242L15 6.5" />
            </svg>
            <span className="text-sm">Serviços</span>
          </Link>

          <Link
            href="/clients"
            className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-all duration-200 ${
              isClientsActive
                ? "bg-gradient-to-r from-amber-500/15 to-transparent text-amber-300 font-semibold border-l-2 border-amber-500"
                : "text-slate-400 hover:text-slate-100 hover:bg-slate-800/50"
            }`}
          >
            <svg
              className={`w-5 h-5 shrink-0 ${isClientsActive ? "text-amber-400" : "text-slate-400"}`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <span className="text-sm">Clientes</span>
          </Link>
        </nav>
      </div>

      {/* Bottom info */}
      <div className="pt-4 border-t border-slate-800/80">
        <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800/80 flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center font-bold text-xs text-amber-400">
            BF
          </div>
          <div className="truncate">
            <p className="text-xs font-semibold text-white truncate">Barbearia Central</p>
            <p className="text-[11px] text-slate-400 truncate">Plano Pro Ativo</p>
          </div>
        </div>
      </div>
      </aside>

      {/* Navegação Mobile (Bottom Bar) */}
      <nav
        aria-label="Navegação principal mobile"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#0D131F]/95 backdrop-blur-xl border-t border-slate-800/80 px-2 py-2 flex items-center justify-around"
      >
        <Link
          href="/"
          className={`flex flex-col items-center gap-1 px-4 py-1.5 rounded-xl text-xs font-medium transition-colors ${
            isHomeActive ? "text-amber-400" : "text-slate-400 hover:text-slate-200"
          }`}
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
          <span>Início</span>
        </Link>

        <Link
          href="/services"
          className={`flex flex-col items-center gap-1 px-4 py-1.5 rounded-xl text-xs font-medium transition-colors ${
            isServicesActive ? "text-amber-400" : "text-slate-400 hover:text-slate-200"
          }`}
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.879 2.879a3 3 0 11-4.242-4.242L10.757 10.757m0 0l-2.878-2.878a3 3 0 114.242-4.242L15 6.5" />
          </svg>
          <span>Serviços</span>
        </Link>

        <Link
          href="/clients"
          className={`flex flex-col items-center gap-1 px-4 py-1.5 rounded-xl text-xs font-medium transition-colors ${
            isClientsActive ? "text-amber-400" : "text-slate-400 hover:text-slate-200"
          }`}
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span>Clientes</span>
        </Link>
      </nav>
    </>
  );
}
