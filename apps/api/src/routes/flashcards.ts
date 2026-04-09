import type { FastifyPluginAsync } from 'fastify';

export const flashcardsRoutes: FastifyPluginAsync = async (app) => {
  app.get('/', async (request, reply) => {
    return { message: 'flashcards routes - coming soon' };
  });
};
