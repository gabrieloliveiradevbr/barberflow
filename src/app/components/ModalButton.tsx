"use client";

import type { ModalButtonProps } from "../types";

export default function ModalButton({ tipo, abrirModal }: ModalButtonProps) {
  return (
    <button
      type="button"
      onClick={abrirModal}
      className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white text-sm font-semibold px-4 sm:px-5 py-2.5 rounded-xl shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/35 active:scale-95 transition-all duration-200 cursor-pointer"
    >
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
      </svg>
      <span>{tipo}</span>
    </button>
  );
}
