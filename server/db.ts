import { Pool, neonConfig } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-serverless';
import ws from "ws";
import * as schema from "@shared/schema";

neonConfig.webSocketConstructor = ws;

console.log('[DB] Checking DATABASE_URL...');
console.log('[DB] DATABASE_URL exists:', !!process.env.DATABASE_URL);
console.log('[DB] DATABASE_URL length:', process.env.DATABASE_URL?.length || 0);
console.log('[DB] All env keys with DATABASE:', Object.keys(process.env).filter(k => k.includes('DATABASE')));

if (!process.env.DATABASE_URL) {
  console.error('[DB] ERROR: DATABASE_URL is not set!');
  console.error('[DB] Please add your Neon database connection string as a secret.');
  console.error('[DB] Go to Tools → Secrets and add DATABASE_URL with your connection string from neon.tech');
  throw new Error(
    "DATABASE_URL must be set. Please add it in the Secrets panel (Tools → Secrets)",
  );
}

if (process.env.DATABASE_URL.length === 0) {
  console.error('[DB] ERROR: DATABASE_URL is empty!');
  console.error('[DB] Please provide a valid Neon database connection string.');
  throw new Error(
    "DATABASE_URL is empty. Please add your Neon connection string in the Secrets panel",
  );
}

console.log('[DB] DATABASE_URL is set, creating connection pool...');
export const pool = new Pool({ connectionString: process.env.DATABASE_URL });
export const db = drizzle({ client: pool, schema });
console.log('[DB] Database connection configured successfully');
