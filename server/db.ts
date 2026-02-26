import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import * as schema from "@shared/schema";

const { Pool } = pg;

const connectionString = "postgresql://neondb_owner:npg_0GZ3UQxPbkgh@ep-silent-art-acye9k4d-pooler.sa-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require";

export const pool = new Pool({ 
  connectionString: process.env.DATABASE_URL || connectionString 
});
export const db = drizzle(pool, { schema });

// Helper to check for column existence and add if missing (simple migration)
async function ensureColumns() {
  try {
    await pool.query('ALTER TABLE proposals ADD COLUMN IF NOT EXISTS problem text NOT NULL DEFAULT \'\'');
    await pool.query('ALTER TABLE proposals ADD COLUMN IF NOT EXISTS solution text NOT NULL DEFAULT \'\'');
    await pool.query('ALTER TABLE home_content ADD COLUMN IF NOT EXISTS transparency_text text NOT NULL DEFAULT \'Publicaremos informes trimestrales de gestión accesibles a todos los vecinos.\'');
  } catch (err) {
    console.error('Migration error:', err);
  }
}
ensureColumns();