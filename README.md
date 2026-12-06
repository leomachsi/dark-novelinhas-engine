# dark-novelinhas-engine

Motor autônomo de criação, renderização, publicação e otimização de um canal dark de **novelinhas e histórias curtas seriadas** — vídeos verticais 9:16 de 61 a 90 segundos, com alta retenção.

Após a configuração inicial das contas, o sistema opera **100% de forma autônoma**. O único papel do operador no dia a dia é enviar ideias, temas e direções criativas pelo **Box de Ideias**.

## 🎯 Meta de negócio

**R$ 1.000 de lucro líquido em até 90 dias** (quanto antes, melhor).

Como a monetização nativa (AdSense / Creator Rewards) demora para destravar em contas novas, o sistema já nasce preparado para gerar receita desde a primeira semana:

- links de afiliado no link da bio e no comentário fixado, com rastreamento de cliques (UTM);
- micro-infoprodutos / coletâneas no link da bio;
- acompanhamento de **custos de API vs. receita total** para medir o lucro líquido real.

O dashboard exibe o **termômetro da meta**: receita acumulada − custos de API, com contagem regressiva dos 90 dias.

## 🧩 Como funciona

```
Ideia (Box de Ideias / webhook)
  → Roteiro seriado (memória de personagens e enredo)
  → Narração TTS + cenas visuais consistentes + trilha livre de direitos
  → Legendas dinâmicas palavra por palavra
  → Montagem final via FFmpeg (1080x1920, 9:16)
  → Validação do arquivo → Publicação nas contas conectadas
  → Coleta diária de métricas → retroalimentação do gerador de roteiros
```

Estrutura de retenção dos episódios:

| Trecho | Tempo | Função |
| --- | --- | --- |
| Gancho | 0–3s | Prender atenção imediatamente |
| Conflito / Tensão | 3–15s | Criar urgência |
| Desenvolvimento rápido | 15–55s | Avançar a história |
| Cliffhanger + CTA | 55–75s | Fazer voltar no próximo episódio |

## 🚀 Quickstart (VPS Linux sem GPU)

```bash
cp .env.example .env   # preencha as variáveis (nunca commite o .env)
docker compose up -d --build
curl http://localhost:3000/health
```

Serviços: `api` (Fastify + dashboard), `worker` (filas BullMQ), `redis`, `postgres`.

## 🔐 Segredos e 1Password

**Nenhuma senha, chave ou token é commitada no repositório nem armazenada em texto puro no banco.**

Toda credencial, token OAuth e refresh token vive num **Vault exclusivo do projeto** no 1Password, acessado pelo SDK oficial (`@1password/sdk`) com um Service Account (`OP_SERVICE_ACCOUNT_TOKEN` no `.env`).

Veja o checklist completo em [docs/SETUP.md](docs/SETUP.md) e a arquitetura em [ARCHITECTURE.md](ARCHITECTURE.md).

## 🗂️ Estrutura

```
apps/api/          # Fastify: health, intake de ideias, dashboard, webhooks
apps/worker/       # Filas BullMQ: script, render (concorrência 1), publish, metrics
packages/core/     # Tipos compartilhados (Idea, Episode, Character, Series, PublishJob, Metric)
packages/secrets/  # Integração 1Password (SDK + Service Account)
packages/adapters/ # Adapters de redes sociais (YouTube, Instagram, Facebook, TikTok, Bilibili)
packages/media/    # LLM, TTS, cenas, legendas, render FFmpeg
packages/seo/      # Título, descrição, hashtags, links UTM
packages/metrics/  # Coletor de métricas + termômetro da meta de R$ 1.000
prisma/            # Schema do banco (Idea, Episode, Character, Publish, Metric, ApiCost, Revenue)
docs/              # Documentação de setup e operação
scripts/           # Utilitários (ex.: check-env)
```

## 🗺️ Roadmap

- **Etapa 1 — Esqueleto (esta etapa):** stack, arquitetura, docker-compose, integração 1Password e interface dos adapters.
- **Etapa 2 — Pipeline criativo:** roteiro seriado, TTS, cenas, legendas, render FFmpeg e validação.
- **Etapa 3 — Publicação:** adapters completos + agendador + validação de arquivo.
- **Etapa 4 — Métricas e otimização:** coletor diário, retroalimentação do roteiro, dashboard e termômetro da meta.
- **Etapa 5 — Monetização:** links de afiliado/UTM, micro-infoprodutos e relatório de lucro líquido.
