import type { HonoEnv } from '@/types/HonoEnv';
import { createMiddleware } from 'hono/factory';
import { HTTPException } from 'hono/http-exception';

export const checkAuthMiddleware = createMiddleware<HonoEnv>(async (c, next) => {
  const session = c.get('session');

  if (!session) {
    throw new HTTPException(401, { message: 'Unauthorized' });
  }

  return next();
});
