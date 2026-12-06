import pino from 'pino';
import { createQueues, startWorkers } from './queues.js';
import { startScheduler } from './scheduler.js';

const logger = pino({ level: process.env.LOG_LEVEL ?? 'info' });

async function main(): Promise<void> {
  const queues = createQueues();
  startWorkers(queues, logger);
  startScheduler(queues, logger);
  logger.info('worker iniciado — filas: script, render (concorrência 1), publish, metrics');
}

main().catch((err) => {
  logger.error(err, 'falha ao iniciar worker');
  process.exit(1);
});
