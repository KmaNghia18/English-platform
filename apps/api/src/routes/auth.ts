import type { FastifyPluginAsync } from 'fastify';

export const authRoutes: FastifyPluginAsync = async (app) => {
  app.get('/', async (request, reply) => {
    return { message: 'auth routes - coming soon' };
  });
};
