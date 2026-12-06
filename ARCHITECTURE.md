# ARCHITECTURE.md — dark-novelinhas-engine

## 1. Visão

Sistema autônomo (após setup) de criação, renderização, publicação e otimização de novelinhas curtas verticais (9:16, 61–90s) para canais dark, em YouTube Shorts, Instagram Reels, Facebook Reels, TikTok e Bilibili.

Meta: **R$ 1.000 de lucro líquido em até 90 dias** (receita − custos de API), com receita desde a primeira semana via afiliados e micro-infoprodutos.

## 2. Stack — justificativa

| Camada | Escolha | Por quê |
| --- | --- | --- |
| Linguagem | TypeScript + Node.js 22 | Linguagem única em todo o projeto; SDK do 1Password é first-class em JS/TS; ecossistema maduro de filas e FFmpeg |
| API + Dashboard | Fastify | Leve, rápido, tipado; serve API e dashboard no mesmo serviço |
| Fila | BullMQ + Redis 7 | Retry com backoff exponencial nativo, jobs adiados (agendamento), concorrência configurável por fila |
| Banco | PostgreSQL 16 + Prisma | Modelo relacional claro (séries → episódios → publicações → métricas); migrações versionadas |
| Render | FFmpeg via CLI (CPU-only) | Sem GPU na VPS; 1080x1920 9:16; montagem determinística e barata |
| TTS padrão | Edge TTS (gratuito) | Custo zero para narração; opção paga (ElevenLabs / OpenAI TTS) via env quando quiser qualidade premium |
| LLM | Endpoint OpenAI-compatible via env | Troca de provedor/modelo sem mudar código (OpenAI, Groq, Together, etc.) |
| Segredos | 1Password SDK oficial (`@1password/sdk`) | Service Account restrito a um Vault exclusivo; nada em texto puro no repo ou no banco |
| Logs | pino (JSON estruturado) | Logs parseáveis por ferramentas de observabilidade |
| Alertas | Webhook genérico via env | Erros e expiração de token disparam POST para o webhook configurado |

**Custo operacional alvo:** VPS modesta + Redis/Postgres em containers + LLM/TTS por uso. Edge TTS gratuito e LLM barato mantêm o custo por vídeo na casa dos centavos.

## 3. Serviços (docker-compose)

```
┌──────────────┐   enfileira    ┌──────────────┐
│  apps/api    │ ─────────────▶ │   redis      │
│  Fastify     │   BullMQ       │   (BullMQ)   │
└──────┬───────┘                └──────┬───────┘
       │ lê/escreve                    │ consome
       ▼                               ▼
┌──────────────┐                ┌──────────────┐
│  postgres    │                │ apps/worker  │
│  (Prisma)    │                │ 1 render por │
└──────────────┘                │ vez (conc.1) │
                                └──────┬───────┘
                                       │ publica
                                       ▼
                                ┌──────────────┐
                                │  adapters    │
                                │  (plataformas│
                                │   via 1Pass) │
                                └──────────────┘
```

- **api**: HTTP (porta 3000) — health, intake de ideias, dashboard, webhooks.
- **worker**: processa as filas `script`, `render`, `publish`, `metrics`. A fila `render` tem **concorrência 1** e limites de CPU/RAM no compose para não estourar a VPS.
- **redis**: Redis 7 — backend do BullMQ.
- **postgres**: PostgreSQL 16 — dados do Prisma.

## 4. Fluxo (pipeline)

```
Box de Ideias (painel/webhook)
  → Idea (status: queued)
  → [script] roteiro seriado com memória de personagens/enredo
       Gancho 0–3s → Conflito 3–15s → Desenvolvimento 15–55s → Cliffhanger + CTA 55–75s
  → [render] TTS + cenas + trilha + legendas palavra por palavra + FFmpeg 1080x1920
  → validação do arquivo final (duração, resolução, áudio presente)
  → [publish] adapters publicam nas contas conectadas nos horários configurados
  → [metrics] coleta diária (views, retenção, likes, comentários, cliques em links)
  → retroalimentação: ganchos/estilos/temas com melhor desempenho são priorizados
```

Cada etapa é um job BullMQ com `attempts` + backoff exponencial. Falha de API não derruba o pipeline: o job é reagendado e o erro vai para o log JSON e para o webhook de alerta.

## 5. Regra de 1 renderização por vez

Renderização de vídeo é a etapa mais pesada em CPU/RAM. A fila `render` é configurada com `concurrency: 1` no worker e com limites de recursos no `docker-compose.yml`. Os demais jobs (roteiro, publicação, métricas) podem rodar em paralelo, mas nunca haverá dois renders simultâneos.

## 6. Modelo de segredos (1Password)

- Um **Service Account** (`OP_SERVICE_ACCOUNT_TOKEN`, no `.env`) com acesso restrito a **um Vault exclusivo** do projeto (`OP_VAULT_NAME`, ex.: `dark-novelinhas-engine`).
- O pacote `packages/secrets` é a **única** porta de entrada para segredos. Nenhum outro pacote lê variáveis de token diretamente.
- Cada conta/plataforma é um **item** no Vault, identificado por um nome padronizado (ver `docs/SETUP.md`):
  - `novelinhas-youtube`, `novelinhas-instagram`, `novelinhas-facebook`, `novelinhas-tiktok`, `novelinhas-bilibili`
- Refresh tokens são **atualizados de volta no Vault** após cada refresh (rotação), nunca persistidos no Postgres.
- O banco guarda apenas referências (nome do item no Vault) e metadados não sensíveis (ex.: data de expiração do token, status da conexão).
- Novas contas/plataformas são cadastradas pela interface referenciando (ou gravando) o item no Vault — sem alterar o núcleo.

## 7. Adapters (padrão Adapter/Plugin)

Toda plataforma implementa a interface `SocialAdapter` (`packages/adapters/src/SocialAdapter.ts`):

```ts
connect()        // valida credenciais do Vault e retorna status da conexão
publish(input)   // publica o vídeo + metadados; retorna id/url da publicação
fetchMetrics()   // coleta views, retenção, likes, comentários, cliques
refreshToken()   // renova o token OAuth e grava o novo no Vault
healthCheck()    // verifica se a conta está conectada e o token válido
```

Adicionar uma plataforma nova = criar um arquivo que implementa a interface e registrá-lo no índice de adapters. Nada no `worker` ou na `api` precisa mudar.

## 8. Modelo de custos e meta

- `ApiCost`: cada chamada paga (LLM, TTS pago, APIs) registra custo em centavos.
- `Revenue`: cada receita registrada (afiliado, infoproduto, monetização nativa) com origem e UTM.
- **Lucro líquido = Σ Revenue − Σ ApiCost.**
- O termômetro da meta (`packages/metrics`) calcula: meta R$ 1.000, acumulado, restante, progresso %, dias restantes dos 90 e ritmo necessário por dia.
- `GOAL_START_DATE` (env) marca o dia 1 da contagem regressiva.

## 9. Dados (Prisma)

`Series` 1—N `Episode` 1—N `Publish` (por plataforma) · `Character` N—N `Series` (memória de personagens) · `Idea` → `Episode` · `Metric` por `Publish` · `ApiCost` / `Revenue` para o termômetro. Ver `prisma/schema.prisma`.

## 10. Falhas e observabilidade

- **Retry:** BullMQ `attempts: 3` + backoff exponencial (1 min → 5 min → 15 min).
- **Logs:** pino, JSON estruturado, com `jobId`, `episodeId` e `platform` em todos os eventos.
- **Alertas:** webhook (`ALERT_WEBHOOK_URL`) para erros repetidos e token prestes a expirar.
- **Idempotência:** jobs de publicação verificam se o episódio já foi publicado naquela conta antes de publicar de novo.
