import { Hono } from 'hono';
import { logger } from 'hono/logger';
import expenses from './routes/expenses';
import { auth } from './lib/auth';
import { Scalar } from '@scalar/hono-api-reference';
import { authMiddleware } from './middlewares/authMiddleware';
import { HTTPException } from 'hono/http-exception';

const app = new Hono<{
  Variables: {
    user: typeof auth.$Infer.Session.user | null;
    session: typeof auth.$Infer.Session.session | null;
  };
}>().basePath('/api');

app.use(logger());
app.use("*", authMiddleware);

app.on(['POST', 'GET'], '/auth/*', (c) => {
  return auth.handler(c.req.raw);
});

app.get(
  '/docs',
  Scalar({
    pageTitle: 'API Documentation',
    sources: [{ url: '/api/auth/open-api/generate-schema', title: 'Auth' }],
  })
);
app.route('/', expenses);

app.onError((err, c) => {
  if (err instanceof HTTPException) {
    return err.getResponse();
  }
  return c.json(
    {
      success: false,
      message: err.message,
      error: err,
      stack: process.env.NODE_ENV === 'production' ? null : err.stack,
    },
    500
  );
});

export default app;
