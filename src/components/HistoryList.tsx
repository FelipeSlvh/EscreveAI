"use client";

import CopyButton from "@/components/CopyButton";
import type { HistoryItem } from "@/lib/useHistory";

interface HistoryListProps {
  items: HistoryItem[];
}

const COPY_CLASS =
  "min-w-[76px] shrink-0 rounded-md border border-zinc-700 px-3 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-violet-500 hover:text-violet-300";

function formatTime(createdAt: number) {
  return new Date(createdAt).toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function HistoryList({ items }: HistoryListProps) {
  return (
    <section aria-label="Histórico de textos">
      <h2 className="mb-4 text-lg font-semibold text-white">Histórico</h2>

      {items.length === 0 ? (
        <p className="rounded-xl border border-dashed border-zinc-800 px-4 py-6 text-center text-sm text-zinc-500">
          Nenhum texto gerado ainda. Os últimos 5 aparecem aqui.
        </p>
      ) : (
        <ul className="space-y-3">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex items-start justify-between gap-4 rounded-xl border border-zinc-800 bg-zinc-900/60 p-4"
            >
              <div className="min-w-0">
                <div className="mb-1.5 flex items-center gap-2 text-xs">
                  <span className="rounded-full border border-zinc-700 bg-zinc-800 px-2.5 py-0.5 font-medium text-violet-300">
                    {item.typeLabel}
                  </span>
                  <time
                    dateTime={new Date(item.createdAt).toISOString()}
                    className="text-zinc-500"
                  >
                    {formatTime(item.createdAt)}
                  </time>
                </div>
                <p className="line-clamp-2 text-sm leading-relaxed text-zinc-400">
                  {item.text}
                </p>
              </div>
              <CopyButton text={item.text} className={COPY_CLASS} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
