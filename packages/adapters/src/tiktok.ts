import type { Metric } from '@dark-novelinhas/core';
import type { ConnectionStatus, PublishInput, PublishResult, SocialAdapter } from './SocialAdapter.js';

// TikTok — Content Posting API (TikTok for Developers).
// Item do Vault: "novelinhas-tiktok" (ver docs/SETUP.md).
// TODO (Etapa 3): implementar — init de upload (POST /v2/post/publish/video/init/),
// upload do vídeo em chunks e verificação de status de publicação.
export class TikTokAdapter implements SocialAdapter {
  readonly platform = 'tiktok' as const;
  readonly vaultItem = 'novelinhas-tiktok';

  async connect(): Promise<ConnectionStatus> {
    throw new Error('TODO (Etapa 3): implementar TikTokAdapter.connect()');
  }

  async publish(_input: PublishInput): Promise<PublishResult> {
    throw new Error('TODO (Etapa 3): implementar TikTokAdapter.publish()');
  }

  async fetchMetrics(_externalId: string): Promise<Metric> {
    throw new Error('TODO (Etapa 4): implementar TikTokAdapter.fetchMetrics()');
  }

  async refreshToken(): Promise<void> {
    throw new Error('TODO (Etapa 3): implementar TikTokAdapter.refreshToken()');
  }

  async healthCheck(): Promise<ConnectionStatus> {
    throw new Error('TODO (Etapa 3): implementar TikTokAdapter.healthCheck()');
  }
}
