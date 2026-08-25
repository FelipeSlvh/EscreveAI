export type TextTypeId = "email" | "linkedin" | "produto" | "bio";

export type FieldType = "text" | "textarea" | "select";

export interface FieldConfig {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  placeholder?: string;
  options?: string[];
}

export interface TextTypeConfig {
  id: TextTypeId;
  label: string;
  description: string;
  fields: FieldConfig[];
  systemPrompt: string;
}

export type FieldValues = Record<string, string>;

export const TEXT_TYPES: Record<TextTypeId, TextTypeConfig> = {
  email: {
    id: "email",
    label: "Email profissional",
    description: "Emails claros e adequados para qualquer contexto de trabalho.",
    fields: [
      {
        name: "recipient",
        label: "Para quem",
        type: "text",
        required: true,
        placeholder: "Ex.: cliente João da ACME",
      },
      {
        name: "subject",
        label: "Assunto",
        type: "text",
        required: true,
        placeholder: "Ex.: Renovação de contrato para 2026",
      },
      {
        name: "tone",
        label: "Tom",
        type: "select",
        options: ["Formal", "Neutro", "Amigável"],
      },
    ],
    systemPrompt:
      "Você é um redator especialista em comunicação corporativa. Escreva um email em português do Brasil com base nas informações fornecidas pelo usuário. O email deve ser claro, objetivo e adequado ao contexto e ao tom solicitado. Inclua uma saudação inicial curta e uma despedida adequada, sem assinatura com nome. Não inclua linha de assunto no texto. Responda APENAS com o conteúdo do email, sem introduções como 'Claro!' ou 'Aqui está' e sem comentários extras.",
  },
  linkedin: {
    id: "linkedin",
    label: "Post para LinkedIn",
    description: "Posts com gancho forte para engajar sua rede profissional.",
    fields: [
      {
        name: "topic",
        label: "Tema",
        type: "text",
        required: true,
        placeholder: "Ex.: lições aprendidas ao liderar meu primeiro time",
      },
      {
        name: "goal",
        label: "Objetivo",
        type: "select",
        options: [
          "Compartilhar experiência",
          "Educar o público",
          "Gerar discussão",
          "Divulgar um projeto",
          "Fortalecer autoridade",
        ],
      },
      {
        name: "tone",
        label: "Tom",
        type: "select",
        options: ["Inspirador", "Direto ao ponto", "Reflexivo", "Descontraído"],
      },
    ],
    systemPrompt:
      "Você é um especialista em conteúdo para LinkedIn. Escreva um post em português do Brasil com base nas informações fornecidas. O post deve ter um gancho forte na primeira linha, parágrafos curtos de 1 a 2 frases, linguagem natural e profissional, e terminar com uma pergunta ou convite à interação. Use no máximo 5 hashtags relevantes no final. Responda APENAS com o texto do post, sem introduções como 'Claro!' e sem comentários extras.",
  },
  produto: {
    id: "produto",
    label: "Descrição de produto",
    description: "Descrições persuasivas para páginas de loja online.",
    fields: [
      {
        name: "name",
        label: "Nome do produto",
        type: "text",
        required: true,
        placeholder: "Ex.: Fone de ouvido SoundMax Pro",
      },
      {
        name: "audience",
        label: "Público-alvo",
        type: "text",
        required: true,
        placeholder: "Ex.: profissionais de home office",
      },
      {
        name: "differentiators",
        label: "Diferenciais",
        type: "textarea",
        required: true,
        placeholder: "Ex.: cancelamento de ruído ativo, 40h de bateria, conexão simultânea com 2 dispositivos",
      },
    ],
    systemPrompt:
      "Você é um copywriter especialista em e-commerce. Escreva uma descrição de produto em português do Brasil com base nas informações fornecidas. A descrição deve destacar benefícios (não apenas características), ser persuasiva porém honesta, e adequada para uma página de loja online. Estruture com um parágrafo de abertura atrativo seguido de uma lista curta com os principais destaques. Responda APENAS com a descrição, sem introduções como 'Claro!' e sem comentários extras.",
  },
  bio: {
    id: "bio",
    label: "Bio profissional",
    description: "Bios concisas e credíveis para LinkedIn e portfólios.",
    fields: [
      {
        name: "name",
        label: "Nome",
        type: "text",
        required: true,
        placeholder: "Ex.: Mariana Silva",
      },
      {
        name: "role",
        label: "Cargo / área",
        type: "text",
        required: true,
        placeholder: "Ex.: Product Manager",
      },
      {
        name: "experience",
        label: "Experiência",
        type: "textarea",
        required: true,
        placeholder: "Ex.: 8 anos em produtos digitais, passagens por startups e grandes empresas de tecnologia",
      },
      {
        name: "tone",
        label: "Tom",
        type: "select",
        options: ["Formal", "Confiante", "Acolhedor"],
      },
    ],
    systemPrompt:
      "Você é um redator especialista em marca pessoal. Escreva uma bio profissional em português do Brasil com base nas informações fornecidas. A bio deve ter entre 2 e 4 frases, transmitir credibilidade e personalidade, destacar a experiência e o valor que a pessoa entrega, e funcionar bem no LinkedIn ou em portfólios. Use primeira pessoa se o tom for acolhedor e terceira pessoa nos demais casos. Responda APENAS com o texto da bio, sem introduções como 'Claro!' e sem comentários extras.",
  },
};

export function buildUserMessage(typeId: TextTypeId, values: FieldValues): string {
  const config = TEXT_TYPES[typeId];
  return config.fields
    .map((field) => `${field.label}: ${values[field.name]?.trim() || "(não informado)"}`)
    .join("\n");
}
