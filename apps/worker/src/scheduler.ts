import type { Logger } from 'pino';
import type { Queues } from './queues.js';

// Agendador — puxa a próxima ideia/episódio da fila e enfileira o roteiro.
// TODO (Etapa 3): ler a próxima Idea do Postgres (Prisma), respeitar
// PUBLISH_SCHEDULE e enfileirar jobs de script/publish nos horários configurados.
export function startScheduler(queues: Queues, logger: Logger): void {
  logger.info(
    { schedule: process.env.PUBLISH_SCHEDULE ?? 'não configurado' },
    'agendador iniciado (stub — Etapa 3)',
  );
  // Stub: nenhum job é enfileirado automaticamente nesta etapa.
  void queues;
}
