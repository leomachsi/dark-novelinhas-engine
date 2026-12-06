import type { Job } from 'bullmq';
import type { Logger } from 'pino';

// Job de render — TTS + cenas + trilha + legendas + FFmpeg 1080x1920 (9:16).
// Roda com concorrência 1 (ver queues.ts) para não estourar CPU/RAM da VPS.
// TODO (Etapa 2): implementar com packages/media (tts, scenes, captions, render),
// validar o arquivo final (duração, resolução, áudio) e enfileirar publish.
export async function processRenderJob(job: Job, logger: Logger): Promise<void> {
  logger.info({ jobId: job.id, data: job.data }, 'render: job recebido (stub)');
}
