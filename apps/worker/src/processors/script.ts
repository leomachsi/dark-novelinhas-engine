import type { Job } from 'bullmq';
import type { Logger } from 'pino';

// Job de roteiro — gera o episódio seriado com memória de personagens/enredo.
// TODO (Etapa 2): chamar packages/media (LLM) com o prompt de alta retenção
// (Gancho 0–3s → Conflito 3–15s → Desenvolvimento 15–55s → Cliffhanger + CTA),
// persistir o Episode no Postgres e enfileirar o job de render.
export async function processScriptJob(job: Job, logger: Logger): Promise<void> {
  logger.info({ jobId: job.id, data: job.data }, 'roteiro: job recebido (stub)');
}
