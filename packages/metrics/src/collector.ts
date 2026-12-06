import type { Metric, Platform } from '@dark-novelinhas/core';

// Coletor diário de métricas por plataforma (views, retenção, likes,
// comentários, cliques em links). Alimenta a retroalimentação do roteiro.
// TODO (Etapa 4): implementar chamando adapter.fetchMetrics() por conta
// conectada e persistindo Metric no Postgres.
export interface MetricsCollector {
  collect(platform: Platform, accountItem: string): Promise<Metric[]>;
}

export class StubMetricsCollector implements MetricsCollector {
  async collect(_platform: Platform, _accountItem: string): Promise<Metric[]> {
    throw new Error('TODO (Etapa 4): implementar StubMetricsCollector.collect()');
  }
}
