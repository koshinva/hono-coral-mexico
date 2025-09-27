import { Hono } from 'hono';
import { logger } from 'hono/logger';
import expenses from './routes/expenses';
import { auth } from './lib/auth';
import { Scalar } from '@scalar/hono-api-reference';

const app = new Hono().basePath('/api');
app.use(logger());

app.on(['POST', 'GET'], '/auth/*', (c) => {
  return auth.handler(c.req.raw);
});
app.get(
  '/docs',
  Scalar({
    pageTitle: 'API Documentation',
    sources: [
      { url: '/api/auth/open-api/generate-schema', title: 'Auth' },
    ],
  })
);
app.route('/', expenses);

export default app;
