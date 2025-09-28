import { Hono } from 'hono';
import { logger } from 'hono/logger';
import { auth } from './lib/auth';
import { Scalar } from '@scalar/hono-api-reference';
import { authMiddleware } from './middlewares/authMiddleware';
import { HTTPException } from 'hono/http-exception';
import { todosRoute } from './routes/todosRouter';
import type { HonoEnv } from './types/HonoEnv';
import { cors } from 'hono/cors';

const app = new Hono<HonoEnv>().basePath('/api');

app.use(logger());

app.use('*', authMiddleware);

app.use(
  '/auth/*',
  cors({
    origin: 'http://localhost:3000',
    allowHeaders: ['Content-Type', 'Authorization'],
    allowMethods: ['POST', 'GET', 'OPTIONS'],
    exposeHeaders: ['Content-Length'],
    maxAge: 600,
    credentials: true,
  })
);

app.on(['POST', 'GET'], '/auth/*', (c) => {
  return auth.handler(c.req.raw);
});

app.route('/', todosRoute);

app.get(
  '/docs',
  Scalar({
    pageTitle: 'API Documentation',
    sources: [{ url: '/api/auth/open-api/generate-schema', title: 'Auth' }],
  })
);

app.onError((err, c) => {
  console.log({ err });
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
