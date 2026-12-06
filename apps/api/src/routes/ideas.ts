import type { FastifyInstance } from 'fastify';

// Box de Ideias — entrada de direções criativas do operador.
// TODO (Etapa 2): persistir no Postgres via Prisma e enfileirar o job de roteiro.
export async function ideasRoutes(app: FastifyInstance): Promise<void> {
  app.post<{ Body: { theme: string; genre?: string; tone?: string; seriesId?: string } }>(
    '/ideas',
    async (request, reply) => {
      const { theme, genre, tone, seriesId } = request.body ?? {};
      if (!theme) {
        return reply.code(400).send({ error: 'theme é obrigatório' });
      }
      app.log.info({ theme, genre, tone, seriesId }, 'ideia recebida');
      return reply.code(202).send({ status: 'queued', theme, genre, tone, seriesId });
    },
  );

  app.get('/ideas', async () => {
    // TODO (Etapa 2): listar ideias do banco com status.
    return { ideas: [] };
  });
}
