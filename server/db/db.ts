import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import * as authSchema from './schema/authSchema';
import * as todoSchema from './schema/todoSchema';

const schema = {
  ...authSchema,
  ...todoSchema,
};

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  idleTimeoutMillis: 30000,
  max: 10,
});

export const db = drizzle({ client: pool, schema, casing: 'snake_case' });
