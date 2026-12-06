import type { Metric } from '@dark-novelinhas/core';
import type { ConnectionStatus, PublishInput, PublishResult, SocialAdapter } from './SocialAdapter.js';

// Facebook Reels — Graph API, via a mesma Página do Facebook usada pelo Instagram.
// Item do Vault: "novelinhas-facebook" (ver docs/SETUP.md).
// TODO (Etapa 3): implementar — upload de vídeo para a Página
// (POST /{page-id}/videos) com `video_type` de Reel e métricas via insights.
export class FacebookAdapter implements SocialAdapter {
  readonly platform = 'facebook' as const;
  readonly vaultItem = 'novelinhas-facebook';

  async connect(): Promise<ConnectionStatus> {
    throw new Error('TODO (Etapa 3): implementar FacebookAdapter.connect()');
  }

  async publish(_input: PublishInput): Promise<PublishResult> {
    throw new Error('TODO (Etapa 3): implementar FacebookAdapter.publish()');
  }

  async fetchMetrics(_externalId: string): Promise<Metric> {
    throw new Error('TODO (Etapa 4): implementar FacebookAdapter.fetchMetrics()');
  }

  async refreshToken(): Promise<void> {
    throw new Error('TODO (Etapa 3): implementar FacebookAdapter.refreshToken()');
  }

  async healthCheck(): Promise<ConnectionStatus> {
    throw new Error('TODO (Etapa 3): implementar FacebookAdapter.healthCheck()');
  }
}
