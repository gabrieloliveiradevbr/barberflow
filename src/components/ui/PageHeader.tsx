"use client";

export type PageHeaderProps = {
  title: string;
  subtitle: string;
  badgeText?: string;
  buttonLabel: string;
  onAction: () => void;
};

export default function PageHeader({
  title,
  subtitle,
  badgeText,
  buttonLabel,
  onAction,
}: PageHeaderProps) {
  return (
    <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-slate-800/80">
      <div>
        <div className="flex items-center gap-3">
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            {title}
          </h1>
          {badgeText && (
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-800/80 text-amber-300 border border-slate-700/50">
              {badgeText}
            </span>
          )}
        </div>
        <p className="text-sm text-slate-400 mt-1">{subtitle}</p>
      </div>

      <div className="flex items-center">
        <button
          type="button"
          onClick={onAction}
          className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 text-sm font-semibold px-4 sm:px-5 py-2.5 rounded-xl shadow-lg shadow-amber-500/20 hover:shadow-amber-500/30 active:scale-95 transition-all duration-200 cursor-pointer"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 4v16m8-8H4"
            />
          </svg>
          <span>{buttonLabel}</span>
        </button>
      </div>
    </header>
  );
}
