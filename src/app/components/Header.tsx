export default function Header() {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-2 border-b border-slate-800/60">
      <div>
        <div className="flex items-center gap-2.5">
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            Painel Geral
          </h1>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Barbearia Aberta
          </span>
        </div>
        <p className="text-sm text-slate-400 mt-1">
          Acompanhe agendamentos, clientes e faturamento em tempo real
        </p>
      </div>

      <div className="hidden sm:flex items-center gap-3">
        <div className="px-3.5 py-1.5 rounded-xl bg-slate-900/80 border border-slate-800/80 text-xs font-medium text-slate-300 shadow-inner flex items-center gap-2">
          <svg className="w-4 h-4 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          Hoje
        </div>
      </div>
    </div>
  );
}
