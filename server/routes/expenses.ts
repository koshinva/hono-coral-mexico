import { Hono } from 'hono';
import z from 'zod';
import { zValidator } from '@hono/zod-validator';

const expenses = new Hono().basePath('/expenses');

const expenseSchema = z.object({
  id: z.number().int().positive().min(1),
  description: z.string(),
  amount: z.number(),
  date: z.iso.datetime(),
});

const postExpenseSchema = expenseSchema.omit({ id: true });

const getExpenseByIdSchema = z.object({
  id: z.coerce.number().positive(),
});

type Expense = z.infer<typeof expenseSchema>;

const fakeExpenses: Expense[] = [
  {
    id: 1,
    description: 'Test',
    amount: 100,
    date: new Date().toISOString(),
  },
  {
    id: 2,
    description: 'Test 2',
    amount: 200,
    date: new Date().toISOString(),
  },
  {
    id: 3,
    description: 'Test 3',
    amount: 300,
    date: new Date().toISOString(),
  },
];

expenses.get('/', (c) => c.json({ data: { expenses: fakeExpenses } }));
expenses.post('/', zValidator('json', postExpenseSchema), async (c) => {
  const body = c.req.valid('json');

  const newExpense = { ...body, id: fakeExpenses.length + 1 };
  fakeExpenses.push(newExpense);
  return c.json(
    {
      message: 'Expense created',
      data: { expense: newExpense },
    },
    201
  );
});
expenses.get('/:id{[0-9]+}', zValidator('param', getExpenseByIdSchema), (c) => {
  const { id } = c.req.valid('param');
  const expense = fakeExpenses.find((e) => e.id === id);
  if (!expense) {
    return c.notFound();
  }
  return c.json({ data: { expense } });
});

expenses.get('/total', (c) => {
  const total = fakeExpenses.reduce((acc, e) => acc + e.amount, 0);
  return c.json({ data: { total } });
});

expenses.delete('/:id{[0-9]+}', zValidator('param', getExpenseByIdSchema), (c) => {
  const { id } = c.req.valid('param');
  const expenseIdx = fakeExpenses.findIndex((e) => e.id === id);
  if (expenseIdx === -1) {
    return c.notFound();
  }
  const deletedExpense = fakeExpenses.splice(expenseIdx, 1)[0];
  return c.json({ data: { deletedExpense } });
});

export default expenses;
