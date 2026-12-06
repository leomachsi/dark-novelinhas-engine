import type { Job } from 'bullmq';
import type { Logger } from 'pino';

// Job de métricas — coleta diária por plataforma e alimenta a retroalimentação.
// TODO (Etapa 4): chamar adapter.fetchMetrics() por conta, persistir Metric
// e recalcular o termômetro da meta em packages/metrics.
export async function processMetricsJob(job: Job, logger: Logger): Promise<void> {
  logger.info({ jobId: job.id, data: job.data }, 'metrics: job recebido (stub)');
}
