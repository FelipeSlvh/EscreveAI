import { NextResponse } from "next/server";
import OpenAI from "openai";
import { TEXT_TYPES, buildUserMessage, type FieldValues } from "@/lib/types";

const MODEL = "nvidia/nemotron-3-super-120b-a12b:free";
const OPENROUTER_BASE_URL = "https://openrouter.ai/api/v1";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Requisição inválida." }, { status: 400 });
  }

  const { type, fields } = (body ?? {}) as {
    type?: string;
    fields?: Record<string, unknown>;
  };

  if (!type || !(type in TEXT_TYPES)) {
    return NextResponse.json(
      { error: "Tipo de texto inválido." },
      { status: 400 }
    );
  }

  const config = TEXT_TYPES[type as keyof typeof TEXT_TYPES];

  const values: FieldValues = {};
  for (const field of config.fields) {
    const raw = fields?.[field.name];
    const value = typeof raw === "string" ? raw.trim() : "";
    if (field.required && !value) {
      return NextResponse.json(
        { error: `Preencha o campo "${field.label}".` },
        { status: 400 }
      );
    }
    values[field.name] = value;
  }

  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey || apiKey === "sua-chave-openrouter") {
    return NextResponse.json(
      { error: "Servidor sem OPENROUTER_API_KEY configurada." },
      { status: 500 }
    );
  }

  try {
    const client = new OpenAI({
      apiKey,
      baseURL: OPENROUTER_BASE_URL,
      defaultHeaders: { "X-Title": "EscreveAI" },
    });
    const params = {
      model: MODEL,
      temperature: 0.7,
      max_tokens: 1024,
      messages: [
        { role: "system" as const, content: config.systemPrompt },
        { role: "user" as const, content: buildUserMessage(config.id, values) },
      ],
    };

    const completion = await client.chat.completions.create({
      ...params,
      reasoning: { enabled: false },
    } as typeof params & { reasoning: { enabled: boolean } });

    const text = completion.choices[0]?.message?.content?.trim();
    if (!text) {
      return NextResponse.json(
        { error: "A IA não retornou nenhum texto. Tente novamente." },
        { status: 502 }
      );
    }

    return NextResponse.json({ text });
  } catch (error) {
    console.error("Erro ao chamar a OpenRouter:", error);
    return NextResponse.json(
      { error: "Falha ao gerar o texto. Tente novamente." },
      { status: 500 }
    );
  }
}
