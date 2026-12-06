import type { Metric } from '@dark-novelinhas/core';
import type { ConnectionStatus, PublishInput, PublishResult, SocialAdapter } from './SocialAdapter.js';

// Instagram Reels — Instagram Graph API (conta Business/Creator ligada a uma Página).
// Item do Vault: "novelinhas-instagram" (ver docs/SETUP.md).
// TODO (Etapa 3): implementar — container de mídia (POST /{ig-user-id}/media),
// publicação (POST /{ig-user-id}/media_publish) e métricas via /{ig-media-id}/insights.
export class InstagramAdapter implements SocialAdapter {
  readonly platform = 'instagram' as const;
  readonly vaultItem = 'novelinhas-instagram';

  async connect(): Promise<ConnectionStatus> {
    throw new Error('TODO (Etapa 3): implementar InstagramAdapter.connect()');
  }

  async publish(_input: PublishInput): Promise<PublishResult> {
    throw new Error('TODO (Etapa 3): implementar InstagramAdapter.publish()');
  }

  async fetchMetrics(_externalId: string): Promise<Metric> {
    throw new Error('TODO (Etapa 4): implementar InstagramAdapter.fetchMetrics()');
  }

  async refreshToken(): Promise<void> {
    throw new Error('TODO (Etapa 3): implementar InstagramAdapter.refreshToken()');
  }

  async healthCheck(): Promise<ConnectionStatus> {
    throw new Error('TODO (Etapa 3): implementar InstagramAdapter.healthCheck()');
  }
}
