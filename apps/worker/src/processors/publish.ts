import type { Job } from 'bullmq';
import type { Logger } from 'pino';

// Job de publicação — publica o vídeo nas contas conectadas via adapters.
// TODO (Etapa 3): resolver o adapter da plataforma, verificar idempotência
// (episódio já publicado nesta conta?), publicar e registrar Publish + métricas.
export async function processPublishJob(job: Job, logger: Logger): Promise<void> {
  logger.info({ jobId: job.id, data: job.data }, 'publish: job recebido (stub)');
}
