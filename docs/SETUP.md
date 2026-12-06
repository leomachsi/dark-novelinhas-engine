# SETUP — checklist para colocar o sistema no ar

> **Nunca** cole segredos reais no repositório, em issues ou em prints. Tudo vai para o Vault do 1Password.

## 1. 1Password — Service Account + Vault exclusivo

1. No 1Password, crie um **Vault exclusivo** chamado `dark-novelinhas-engine`.
2. Crie um **Service Account** com acesso **somente** a esse Vault (leitura e escrita).
3. Copie o token do Service Account para `OP_SERVICE_ACCOUNT_TOKEN` no `.env`.
4. Defina `OP_VAULT_NAME=dark-novelinhas-engine` no `.env`.
5. Crie os itens abaixo no Vault (um por conta/plataforma):

| Item no Vault | Conteúdo (campos) |
| --- | --- |
| `novelinhas-youtube` | `client_id`, `client_secret`, `access_token`, `refresh_token`, `channel_id` |
| `novelinhas-instagram` | `app_id`, `app_secret`, `access_token`, `ig_user_id`, `page_id` |
| `novelinhas-facebook` | `app_id`, `app_secret`, `access_token`, `page_id` |
| `novelinhas-tiktok` | `client_key`, `client_secret`, `access_token`, `refresh_token` |
| `novelinhas-bilibili` | `app_key`, `app_secret`, `access_token`, `refresh_token` |

## 2. Contas e apps de desenvolvedor

### YouTube (Shorts)
- Conta Google + canal do YouTube.
- Projeto no **Google Cloud** com a **YouTube Data API v3** ativada.
- Credenciais OAuth 2.0 (tipo Desktop ou Web) → `client_id` / `client_secret`.
- Gerar `access_token` + `refresh_token` com escopo de upload e gravar no item `novelinhas-youtube`.

### Instagram (Reels) + Facebook (Reels)
- App no **Meta for Developers** com os produtos **Instagram Graph API** e **Facebook Login**.
- **Página do Facebook** do canal.
- Conta do **Instagram Business/Creator** ligada à Página.
- Token de acesso de longa duração da Página → itens `novelinhas-instagram` e `novelinhas-facebook`.

### TikTok
- App no **TikTok for Developers** com a **Content Posting API** aprovada.
- `client_key` / `client_secret` e tokens OAuth → item `novelinhas-tiktok`.

### Bilibili
- Conta na **Bilibili Open Platform** e app aprovado.
- ⚠️ O acesso é mais restrito (aprovação de desenvolvedor e escopos limitados). Validar antes de contar com essa plataforma — o adapter pode ficar desativado sem afetar as demais.

## 3. Chaves de API (LLM / TTS)

- **LLM:** chave do provedor OpenAI-compatible escolhido (`LLM_BASE_URL`, `LLM_MODEL`, `LLM_API_KEY`).
- **TTS pago (opcional):** `ELEVENLABS_API_KEY` se `TTS_PROVIDER=elevenlabs`. O padrão `edge` é gratuito e não precisa de chave.

## 4. Subir o sistema

```bash
cp .env.example .env        # preencher tudo acima
npm run check-env           # valida as variáveis obrigatórias
docker compose up -d --build
npm run prisma:migrate      # cria as tabelas
curl http://localhost:3000/health
```

## 5. O que NÃO precisa ainda

- Links de afiliado e micro-infoprodutos/coletâneas são **conteúdo**, não segredos: entram depois, via dashboard (URLs com UTM), sem nada no Vault.
- Contas de anúncio e monetização nativa (AdSense/Creator Rewards) só quando houver volume — o sistema já registra receita e custos desde o dia 1.
