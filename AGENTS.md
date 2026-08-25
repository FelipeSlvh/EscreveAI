# AGENTS.md — EscreveAI

Gerador de textos com IA (email profissional, post LinkedIn, descrição de produto, bio).
Next.js 15 (App Router) + TypeScript + Tailwind v4. Tema escuro. Sem banco, sem auth.
Toda a UI e os prompts são em pt-BR.

## Comandos

- `npm run dev` — dev server (Turbopack) em http://localhost:3000
- `npm run build` — build + lint + typecheck. É a verificação padrão do repo; não há testes
- `npm run start` — serve o build de produção (rodar `build` antes)

## Setup

- `.env.local` precisa de `OPENROUTER_API_KEY`. O placeholder `sua-chave-openrouter` é tratado como ausente pela API route (retorna 500)
- npm 11.x bloqueia scripts de instalação por padrão: pacotes nativos precisam estar no campo `"allowScripts"` do package.json (hoje: `sharp`, `unrs-resolver`). Se adicionar pacote com postinstall, inclua-o lá e rode `npm rebuild <pkg>`
- A pasta se chama `ESCREVEAI` mas o package name é `escreveai` (npm rejeita maiúsculas). Em caso de re-scaffold, passar o nome lowercase explicitamente ao create-next-app

## Integração com IA (OpenRouter)

- Usa o SDK `openai` apontando para `baseURL: https://openrouter.ai/api/v1` — não troque pelo SDK/fetch direto da OpenRouter sem motivo
- Modelo em `MODEL` (`src/app/api/generate/route.ts`): `nvidia/nemotron-3-super-120b-a12b:free`
- `reasoning: { enabled: false }` na chamada é **obrigatório** com este modelo: sem ele o texto gerado sai contaminado com raciocínio. O campo não existe nos tipos do SDK (é específico da OpenRouter) — mantém-se via cast tipado
- Slugs gratuitos mudam com frequência: `deepseek/deepseek-chat-v3-0324:free` foi descontinuado (404 "unavailable for free"). Para listar os atuais: `GET https://openrouter.ai/api/v1/models` e filtrar ids terminando em `:free`
- Tier free: ~20 req/min e 50 req/dia. Gemma/GLM free costumam responder 429 por congestionamento; teste o modelo escolhido com uma chamada real antes de commitar trocas

## Arquitetura

- `src/lib/types.ts` (`TEXT_TYPES`) é a fonte única de verdade: define os campos dinâmicos do formulário **e** os system prompts de cada tipo. Adicionar um novo tipo de texto = editar apenas esse objeto
- Fluxo: form (client) → `POST /api/generate` (valida campos obrigatórios, chama OpenRouter, retorna `{ text }`) → resultado + histórico
- Histórico é estado client-side em memória (`src/lib/useHistory.ts`, máx. 5 itens, some no refresh) — proposital, não é bug
- Key da IA só pode aparecer em `src/app/api/generate/route.ts` (server). Nada de `NEXT_PUBLIC_` para ela

## Gotchas locais (Windows)

- Ao testar a API localmente, mate primeiro processos órfãos que escutem na porta 3000 (`Get-NetTCPConnection -LocalPort 3000 -State Listen` + `taskkill /T /F /PID`): servidor velho respondendo com código antigo já causou falso negativo de verificação
