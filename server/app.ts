import { Hono } from 'hono';
import { logger } from 'hono/logger';
import expenses from './routes/expenses';

const app = new Hono().basePath('/api');
app.use(logger());

app.get('/test/:id', (c) => c.json({ message: `Hello ${c.req.param('id')}` }));
app.route('/', expenses);

export default app;
