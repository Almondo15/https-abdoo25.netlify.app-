import { Pool } from 'pg';
const globalForPg = globalThis as unknown as { pool?: Pool };
export const db = globalForPg.pool ?? new Pool({ connectionString: process.env.DATABASE_URL, ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : undefined, max: 10 });
if (process.env.NODE_ENV !== 'production') globalForPg.pool = db;
