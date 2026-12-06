import type { FastifyInstance } from 'fastify';

// Webhooks — entrada de eventos das plataformas e do Box de Ideias (bot).
// TODO (Etapa 2+): validar assinatura do webhook por plataforma e processar.
export async function webhookRoutes(app: FastifyInstance): Promise<void> {
  app.post('/webhooks/:platform', async (request, reply) => {
    const { platform } = request.params as { platform: string };
    app.log.info({ platform }, 'webhook recebido');
    return reply.code(202).send({ status: 'accepted', platform });
  });
}
