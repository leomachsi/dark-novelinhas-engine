import type { Metric, Platform } from '@dark-novelinhas/core';

export interface PublishInput {
  episodeId: string;
  videoPath: string;
  title: string;
  description: string;
  hashtags: string[];
  pinnedComment?: string;
}

export interface PublishResult {
  externalId: string;
  externalUrl: string;
}

export interface ConnectionStatus {
  connected: boolean;
  accountName?: string;
  tokenExpiresAt?: Date | null;
}

// Interface que TODA plataforma implementa (padrão Adapter/Plugin).
// Adicionar uma plataforma nova = criar um arquivo que implementa esta
// interface e registrá-lo em packages/adapters/src/index.ts.
export interface SocialAdapter {
  readonly platform: Platform;
  /** Nome do item no Vault do 1Password (ex.: "novelinhas-youtube"). */
  readonly vaultItem: string;
  /** Valida as credenciais do Vault e retorna o status da conexão. */
  connect(): Promise<ConnectionStatus>;
  /** Publica o vídeo + metadados; retorna id/url da publicação. */
  publish(input: PublishInput): Promise<PublishResult>;
  /** Coleta métricas da publicação (views, retenção, likes, comentários, cliques). */
  fetchMetrics(externalId: string): Promise<Metric>;
  /** Renova o token OAuth e grava o novo no Vault (rotação). */
  refreshToken(): Promise<void>;
  /** Verifica se a conta está conectada e o token ainda é válido. */
  healthCheck(): Promise<ConnectionStatus>;
}
