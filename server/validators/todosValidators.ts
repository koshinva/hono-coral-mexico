import { zValidator } from '@hono/zod-validator';
import z from 'zod';

const todoIdPathSchema = z.object({
  id: z.uuid(),
});

const todoPostBodySchema = z.object({
  userId: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1).optional(),
});

const todoPutBodySchema = z.object({
  title: z.string().min(1).optional(),
  description: z.string().min(1).optional(),
  completed: z.boolean().optional(),
});

export const todoIdPathValidator = zValidator('param', todoIdPathSchema, (result, c) => {
  if (!result.success) {
    return c.json(
      { success: false, errors: result.error.issues.map((issue) => issue.message) },
      400
    );
  }
});
export const todoPostBodyValidator = zValidator('json', todoPostBodySchema);
export const todoPutBodyValidator = zValidator('json', todoPutBodySchema);
