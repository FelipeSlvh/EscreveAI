"use client";

import { useState } from "react";
import DynamicFields from "@/components/DynamicFields";
import { TEXT_TYPES, type FieldValues, type TextTypeId } from "@/lib/types";
import { INPUT_CLASS } from "@/lib/styles";

interface GeneratorFormProps {
  onGenerated: (typeLabel: string, text: string) => void;
}

function Spinner() {
  return (
    <svg
      className="h-5 w-5 animate-spin"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
      />
    </svg>
  );
}

export default function GeneratorForm({ onGenerated }: GeneratorFormProps) {
  const [typeId, setTypeId] = useState<TextTypeId>("email");
  const [values, setValues] = useState<FieldValues>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const config = TEXT_TYPES[typeId];

  function handleTypeChange(nextId: string) {
    setTypeId(nextId as TextTypeId);
    setValues({});
    setError(null);
  }

  function handleFieldChange(name: string, value: string) {
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const missing = config.fields.find(
      (field) => field.required && !(values[field.name] ?? "").trim()
    );
    if (missing) {
      setError(`Preencha o campo "${missing.label}".`);
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: typeId, fields: values }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error ?? "Não foi possível gerar o texto.");
      }
      onGenerated(config.label, data.text);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Erro inesperado. Tente novamente."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 shadow-xl shadow-black/30 sm:p-8"
    >
      <div className="mb-6">
        <label
          htmlFor="type"
          className="mb-2 block text-sm font-medium text-zinc-300"
        >
          Tipo de texto
        </label>
        <select
          id="type"
          value={typeId}
          onChange={(e) => handleTypeChange(e.target.value)}
          className={`${INPUT_CLASS} cursor-pointer`}
        >
          {Object.values(TEXT_TYPES).map((type) => (
            <option key={type.id} value={type.id}>
              {type.label}
            </option>
          ))}
        </select>
        <p className="mt-2 text-xs text-zinc-500">{config.description}</p>
      </div>

      <DynamicFields
        fields={config.fields}
        values={values}
        onChange={handleFieldChange}
      />

      {error && (
        <p
          role="alert"
          className="mt-5 rounded-lg border border-red-900/60 bg-red-950/50 px-4 py-3 text-sm text-red-300"
        >
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="mt-6 flex w-full items-center justify-center gap-3 rounded-xl bg-violet-600 px-6 py-3.5 text-base font-semibold text-white transition hover:bg-violet-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? (
          <>
            <Spinner />
            Gerando...
          </>
        ) : (
          "Gerar"
        )}
      </button>
    </form>
  );
}
