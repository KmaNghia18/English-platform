import type { FastifyPluginAsync } from 'fastify';

export const quizzesRoutes: FastifyPluginAsync = async (app) => {
  app.get('/', async (request, reply) => {
    return { message: 'quizzes routes - coming soon' };
  });
};
