"use client";

import CopyButton from "@/components/CopyButton";

interface ResultCardProps {
  typeLabel: string;
  text: string;
  onClose: () => void;
}

export default function ResultCard({ typeLabel, text, onClose }: ResultCardProps) {
  return (
    <section
      aria-label="Texto gerado"
      className="rounded-2xl border border-violet-900/50 bg-gradient-to-b from-violet-950/30 to-zinc-900/60 p-6 sm:p-8"
    >
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-violet-300">
          {typeLabel}
        </h2>
        <button
          type="button"
          onClick={onClose}
          className="text-sm text-zinc-500 transition hover:text-zinc-300"
        >
          Fechar
        </button>
      </div>

      <p className="whitespace-pre-wrap text-base leading-relaxed text-zinc-100">
        {text}
      </p>

      <div className="mt-6 flex justify-end">
        <CopyButton text={text} />
      </div>
    </section>
  );
}
