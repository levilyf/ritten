import type { SQLiteDatabase } from 'expo-sqlite';

export const DATABASE_VERSION = 1;

const migrations: Record<number, string[]> = {
  1: [
    `CREATE TABLE IF NOT EXISTS companies (
      id TEXT PRIMARY KEY NOT NULL,
      owner_user_id TEXT NOT NULL,
      display_name TEXT NOT NULL,
      legal_name TEXT,
      gstin TEXT,
      address TEXT,
      state_code TEXT,
      currency TEXT NOT NULL DEFAULT 'INR',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    )`,
    `CREATE TABLE IF NOT EXISTS memberships (
      company_id TEXT NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
      user_id TEXT NOT NULL,
      role TEXT NOT NULL CHECK (role IN ('owner', 'admin', 'collaborator', 'bookkeeper')),
      status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'suspended')),
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      PRIMARY KEY (company_id, user_id)
    )`,
    `CREATE TABLE IF NOT EXISTS contacts (
      id TEXT PRIMARY KEY NOT NULL,
      company_id TEXT NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
      name TEXT NOT NULL,
      email TEXT,
      phone TEXT,
      gstin TEXT,
      address TEXT,
      state_code TEXT,
      source TEXT,
      notes TEXT,
      archived_at TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    )`,
    `CREATE INDEX IF NOT EXISTS contacts_company_idx ON contacts(company_id, archived_at, created_at)`,
    `CREATE INDEX IF NOT EXISTS contacts_phone_idx ON contacts(company_id, phone)`,
    `CREATE INDEX IF NOT EXISTS contacts_email_idx ON contacts(company_id, email)`,
    `CREATE TABLE IF NOT EXISTS pipeline_stages (
      id TEXT PRIMARY KEY NOT NULL,
      company_id TEXT NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
      name TEXT NOT NULL,
      position INTEGER NOT NULL,
      status TEXT NOT NULL CHECK (status IN ('new', 'contacted', 'qualified', 'proposal_sent', 'won', 'lost')),
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    )`,
    `CREATE INDEX IF NOT EXISTS pipeline_stages_company_idx ON pipeline_stages(company_id, position)`,
    `CREATE TABLE IF NOT EXISTS inquiries (
      id TEXT PRIMARY KEY NOT NULL,
      company_id TEXT NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
      contact_id TEXT NOT NULL REFERENCES contacts(id),
      stage_id TEXT NOT NULL REFERENCES pipeline_stages(id),
      title TEXT NOT NULL,
      source TEXT,
      notes TEXT,
      value_minor INTEGER NOT NULL DEFAULT 0,
      currency TEXT NOT NULL DEFAULT 'INR',
      job_id TEXT,
      archived_at TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    )`,
    `CREATE INDEX IF NOT EXISTS inquiries_company_stage_idx ON inquiries(company_id, archived_at, created_at)`,
    `CREATE TABLE IF NOT EXISTS services (
      id TEXT PRIMARY KEY NOT NULL,
      company_id TEXT NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
      name TEXT NOT NULL,
      description TEXT,
      unit TEXT NOT NULL DEFAULT 'project',
      default_price_minor INTEGER NOT NULL,
      currency TEXT NOT NULL DEFAULT 'INR',
      tax_rate_basis_points INTEGER NOT NULL DEFAULT 0,
      hsn_sac TEXT,
      deposit_percentage_basis_points INTEGER NOT NULL DEFAULT 0,
      archived_at TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    )`,
    `CREATE INDEX IF NOT EXISTS services_company_idx ON services(company_id, archived_at, created_at)`,
    `CREATE TABLE IF NOT EXISTS jobs (
      id TEXT PRIMARY KEY NOT NULL,
      company_id TEXT NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
      contact_id TEXT NOT NULL REFERENCES contacts(id),
      stage_id TEXT NOT NULL REFERENCES pipeline_stages(id),
      service_id TEXT REFERENCES services(id),
      title TEXT NOT NULL,
      value_minor INTEGER NOT NULL DEFAULT 0,
      currency TEXT NOT NULL DEFAULT 'INR',
      status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'completed', 'cancelled')),
      due_at TEXT,
      timezone TEXT NOT NULL DEFAULT 'Asia/Kolkata',
      owner_user_id TEXT,
      client_visible INTEGER NOT NULL DEFAULT 0 CHECK (client_visible IN (0, 1)),
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    )`,
    `CREATE INDEX IF NOT EXISTS jobs_company_stage_idx ON jobs(company_id, status, created_at)`,
    `CREATE INDEX IF NOT EXISTS jobs_contact_idx ON jobs(company_id, contact_id)`,
  ],
};

export async function migrateDatabase(db: SQLiteDatabase): Promise<void> {
  await db.execAsync('PRAGMA foreign_keys = ON;');
  const version = (await db.getFirstAsync<{ user_version: number }>('PRAGMA user_version'))?.user_version ?? 0;
  for (let next = version + 1; next <= DATABASE_VERSION; next += 1) {
    await db.withTransactionAsync(async () => {
      for (const statement of migrations[next]) await db.execAsync(statement);
      await db.execAsync(`PRAGMA user_version = ${next}`);
    });
  }
}
