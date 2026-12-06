import { Queue, Worker, type Job } from 'bullmq';
import type { Logger } from 'pino';
import IORedis from 'ioredis';
import { processScriptJob } from './processors/script.js';
import { processRenderJob } from './processors/render.js';
import { processPublishJob } from './processors/publish.js';
import { processMetricsJob } from './processors/metrics.js';

export const QUEUE_NAMES = {
  script: 'script',
  render: 'render',
  publish: 'publish',
  metrics: 'metrics',
} as const;

// Retry com backoff exponencial: 3 tentativas (1 min → 5 min → 15 min).
export const DEFAULT_JOB_OPTIONS = {
  attempts: 3,
  backoff: { type: 'exponential' as const, delay: 60_000 },
  removeOnComplete: 100,
  removeOnFail: 100,
};

export interface Queues {
  script: Queue;
  render: Queue;
  publish: Queue;
  metrics: Queue;
  connection: IORedis;
}

export function createQueues(): Queues {
  const connection = new IORedis(process.env.REDIS_URL ?? 'redis://localhost:6379', {
    maxRetriesPerRequest: null,
  });
  return {
    script: new Queue(QUEUE_NAMES.script, { connection, defaultJobOptions: DEFAULT_JOB_OPTIONS }),
    render: new Queue(QUEUE_NAMES.render, { connection, defaultJobOptions: DEFAULT_JOB_OPTIONS }),
    publish: new Queue(QUEUE_NAMES.publish, { connection, defaultJobOptions: DEFAULT_JOB_OPTIONS }),
    metrics: new Queue(QUEUE_NAMES.metrics, { connection, defaultJobOptions: DEFAULT_JOB_OPTIONS }),
    connection,
  };
}

export function startWorkers(queues: Queues, logger: Logger): void {
  new Worker(queues.script.name, (job: Job) => processScriptJob(job, logger), {
    connection: queues.connection,
  });

  // REGRA: 1 renderização por vez — nunca dois renders simultâneos na VPS.
  new Worker(queues.render.name, (job: Job) => processRenderJob(job, logger), {
    connection: queues.connection,
    concurrency: 1,
  });

  new Worker(queues.publish.name, (job: Job) => processPublishJob(job, logger), {
    connection: queues.connection,
  });

  new Worker(queues.metrics.name, (job: Job) => processMetricsJob(job, logger), {
    connection: queues.connection,
  });
}
