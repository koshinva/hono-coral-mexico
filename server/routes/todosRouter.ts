import { checkAuthMiddleware } from '@/middlewares/checkAuthMiddleware';
import { todosService } from '@/services/todosService';
import type { HonoEnv } from '@/types/HonoEnv';
import {
  todoIdPathValidator,
  todoPostBodyValidator,
  todoPutBodyValidator,
} from '@/validators/todosValidators';
import { Hono } from 'hono';
import { HTTPException } from 'hono/http-exception';

export const todosRoute = new Hono<HonoEnv>()
  .basePath('/todos')
  .use(checkAuthMiddleware)
  .get('/', async (c) => {
    const list = await todosService.getAll();

    return c.json({ data: { todos: list } });
  })
  .get('/user', async (c) => {
    const user = c.get('user');

    if (!user) {
      throw new HTTPException(401, { message: 'Unauthorized' });
    }

    const list = await todosService.getAllByUserId(user.id);

    return c.json({ data: { todos: list } });
  })
  .get('/:id', todoIdPathValidator, async (c) => {
    const id = c.req.valid('param').id;

    const todo = await todosService.getById(id);

    if (!todo) {
      throw new HTTPException(404, { message: 'Todo не найден' });
    }

    return c.json({ data: { todo } });
  })
  .post('/', todoPostBodyValidator, async (c) => {
    const body = c.req.valid('json');

    const todo = await todosService.create(body);

    return c.json({ data: { todo } }, 201);
  })
  .put('/:id', todoIdPathValidator, todoPutBodyValidator, async (c) => {
    const id = c.req.valid('param').id;
    const body = c.req.valid('json');

    const todo = await todosService.update(id, body);

    if (!todo) {
      throw new HTTPException(404, { message: 'Todo не найден' });
    }

    return c.json({ data: { todo } });
  })
  .delete('/:id', todoIdPathValidator, async (c) => {
    const id = c.req.valid('param').id;
    const deleted = await todosService.delete(id);
    if (!deleted) {
      throw new HTTPException(404, { message: 'Todo не найден' });
    }
    return c.json({ data: true, message: 'Deleted successfully' });
  });
