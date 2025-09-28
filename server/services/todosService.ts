import { db } from '@/db/db';
import { todos } from '@/db/schema/todoSchema';
import { desc, eq } from 'drizzle-orm';
import { HTTPException } from 'hono/http-exception';

export const todosService = {
  getAll: async () => {
    try {
      const dbTodos = await db.select().from(todos).orderBy(desc(todos.createdAt));
      return dbTodos;
    } catch (error) {
      throw new HTTPException(400, { message: 'Ошибка получения todos', cause: error });
    }
  },

  getById: async (id: string) => {
    try {
      const [todo] = await db.select().from(todos).where(eq(todos.id, id));
      return todo || null;
    } catch (error) {
      throw new HTTPException(400, { message: 'Ошибка получения todo', cause: error });
    }
  },

  getAllByUserId: async (userId: string) => {
    try {
      const dbTodos = await db
        .select()
        .from(todos)
        .where(eq(todos.userId, userId))
        .orderBy(desc(todos.createdAt));
      return dbTodos;
    } catch (error) {
      throw new HTTPException(400, { message: 'Ошибка получения todos', cause: error });
    }
  },

  create: async (data: { userId: string; title: string; description?: string }) => {
    try {
      const [todo] = await db.insert(todos).values(data).returning();
      return todo;
    } catch (error) {
      throw new HTTPException(400, { message: 'Ошибка создания todo', cause: error });
    }
  },

  update: async (
    id: string,
    data: { title?: string; description?: string; completed?: boolean }
  ) => {
    try {
      const [todo] = await db
        .update(todos)
        .set({ ...data })
        .where(eq(todos.id, id))
        .returning();
      return todo || null;
    } catch (error) {
      throw new HTTPException(400, { message: 'Ошибка обновления todo', cause: error });
    }
  },

  delete: async (id: string) => {
    try {
      const [deleted] = await db.delete(todos).where(eq(todos.id, id)).returning();
      return deleted || null;
    } catch (error) {
      throw new HTTPException(400, { message: 'Ошибка удаления todo', cause: error });
    }
  },
};
