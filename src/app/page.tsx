"use client";

import { useState } from "react";
import Hero from "@/components/Hero";
import GeneratorForm from "@/components/GeneratorForm";
import ResultCard from "@/components/ResultCard";
import HistoryList from "@/components/HistoryList";
import { useHistory } from "@/lib/useHistory";

export default function Home() {
  const { items, addItem } = useHistory();
  const [result, setResult] = useState<{ typeLabel: string; text: string } | null>(
    null
  );

  function handleGenerated(typeLabel: string, text: string) {
    setResult({ typeLabel, text });
    addItem({ typeLabel, text });
  }

  return (
    <main>
      <Hero />

      <div className="mx-auto max-w-2xl px-6 pb-24">
        <section id="gerador" aria-label="Gerador de textos" className="scroll-mt-8">
          <GeneratorForm onGenerated={handleGenerated} />
        </section>

        {result && (
          <div className="mt-10">
            <ResultCard
              typeLabel={result.typeLabel}
              text={result.text}
              onClose={() => setResult(null)}
            />
          </div>
        )}

        <div className="mt-14">
          <HistoryList items={items} />
        </div>

        <footer className="mt-16 border-t border-zinc-900 pt-8 text-center text-xs text-zinc-600">
          EscreveAI · Textos gerados por IA. Revise antes de usar.
        </footer>
      </div>
    </main>
  );
}
