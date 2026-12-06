import Fastify from 'fastify';
import { healthRoutes } from './routes/health.js';
import { ideasRoutes } from './routes/ideas.js';
import { dashboardRoutes } from './routes/dashboard.js';
import { webhookRoutes } from './routes/webhooks.js';

const app = Fastify({
  logger: {
    level: process.env.LOG_LEVEL ?? 'info',
  },
});

app.register(healthRoutes);
app.register(ideasRoutes);
app.register(dashboardRoutes);
app.register(webhookRoutes);

const port = Number(process.env.PORT ?? 3000);

app.listen({ port, host: '0.0.0.0' }).catch((err) => {
  app.log.error(err);
  process.exit(1);
});
