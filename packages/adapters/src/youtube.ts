import type { Metric } from '@dark-novelinhas/core';
import type { ConnectionStatus, PublishInput, PublishResult, SocialAdapter } from './SocialAdapter.js';

// YouTube Shorts — YouTube Data API v3 (upload) + YouTube Analytics (métricas).
// Item do Vault: "novelinhas-youtube" (ver docs/SETUP.md).
// TODO (Etapa 3): implementar com googleapis — upload via videos.insert
// (categoria Shorts, vídeo vertical 9:16), OAuth2 com refresh token do Vault.
export class YouTubeAdapter implements SocialAdapter {
  readonly platform = 'youtube' as const;
  readonly vaultItem = 'novelinhas-youtube';

  async connect(): Promise<ConnectionStatus> {
    throw new Error('TODO (Etapa 3): implementar YouTubeAdapter.connect()');
  }

  async publish(_input: PublishInput): Promise<PublishResult> {
    throw new Error('TODO (Etapa 3): implementar YouTubeAdapter.publish()');
  }

  async fetchMetrics(_externalId: string): Promise<Metric> {
    throw new Error('TODO (Etapa 4): implementar YouTubeAdapter.fetchMetrics()');
  }

  async refreshToken(): Promise<void> {
    throw new Error('TODO (Etapa 3): implementar YouTubeAdapter.refreshToken()');
  }

  async healthCheck(): Promise<ConnectionStatus> {
    throw new Error('TODO (Etapa 3): implementar YouTubeAdapter.healthCheck()');
  }
}
