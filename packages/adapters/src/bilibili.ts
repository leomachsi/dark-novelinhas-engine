import type { Metric } from '@dark-novelinhas/core';
import type { ConnectionStatus, PublishInput, PublishResult, SocialAdapter } from './SocialAdapter.js';

// Bilibili — Bilibili Open Platform.
// Item do Vault: "novelinhas-bilibili" (ver docs/SETUP.md).
// ATENÇÃO: o acesso à Open Platform da Bilibili é mais restrito (aprovação
// de desenvolvedor e escopos limitados). Validar o acesso antes da Etapa 3;
// se indisponível, o adapter fica desativado sem afetar as demais plataformas.
// TODO (Etapa 3): implementar conforme a documentação vigente da Open Platform.
export class BilibiliAdapter implements SocialAdapter {
  readonly platform = 'bilibili' as const;
  readonly vaultItem = 'novelinhas-bilibili';

  async connect(): Promise<ConnectionStatus> {
    throw new Error('TODO (Etapa 3): implementar BilibiliAdapter.connect()');
  }

  async publish(_input: PublishInput): Promise<PublishResult> {
    throw new Error('TODO (Etapa 3): implementar BilibiliAdapter.publish()');
  }

  async fetchMetrics(_externalId: string): Promise<Metric> {
    throw new Error('TODO (Etapa 4): implementar BilibiliAdapter.fetchMetrics()');
  }

  async refreshToken(): Promise<void> {
    throw new Error('TODO (Etapa 3): implementar BilibiliAdapter.refreshToken()');
  }

  async healthCheck(): Promise<ConnectionStatus> {
    throw new Error('TODO (Etapa 3): implementar BilibiliAdapter.healthCheck()');
  }
}
