import type { FastifyInstance } from 'fastify';

// Dashboard — fila de produção, status das conexões e termômetro da meta.
// TODO (Etapa 4): dados reais do BullMQ, do 1Password e de packages/metrics.
export async function dashboardRoutes(app: FastifyInstance): Promise<void> {
  app.get('/dashboard', async () => ({
    queue: { pending: 0, rendering: 0, failed: 0 },
    connections: {
      youtube: 'unknown',
      instagram: 'unknown',
      facebook: 'unknown',
      tiktok: 'unknown',
      bilibili: 'unknown',
    },
    goal: {
      targetBrl: Number(process.env.GOAL_TARGET_BRL ?? 1000),
      netBrl: 0,
      remainingBrl: Number(process.env.GOAL_TARGET_BRL ?? 1000),
      daysLeft: Number(process.env.GOAL_DAYS ?? 90),
    },
  }));
}
