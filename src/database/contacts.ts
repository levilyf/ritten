import type { SQLiteDatabase } from 'expo-sqlite';
import { validateContact, type NewContact } from '../domain/companies';
import { asEntityId, type Contact, type EntityId } from '../domain/types';

export async function createContact(db: SQLiteDatabase, input: NewContact, now = new Date().toISOString()): Promise<Contact> {
  validateContact(input);
  const name = input.name.trim();
  const email = input.email?.trim().toLowerCase() || null;
  const phone = input.phone?.trim() || null;
  const gstin = input.gstin?.trim().toUpperCase() || null;
  const address = input.address?.trim() || null;
  const stateCode = input.stateCode?.trim() || null;
  const source = input.source?.trim() || null;
  const notes = input.notes?.trim() || null;
  await db.runAsync(
    `INSERT INTO contacts (id, company_id, name, email, phone, gstin, address, state_code, source, notes, archived_at, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NULL, ?, ?)`,
    input.id,
    input.companyId,
    name,
    email,
    phone,
    gstin,
    address,
    stateCode,
    source,
    notes,
    now,
    now,
  );
  return {
    id: input.id,
    companyId: input.companyId,
    name,
    email,
    phone,
    gstin,
    address,
    stateCode,
    source,
    notes,
    archivedAt: null,
    createdAt: now,
    updatedAt: now,
  };
}

export async function listContacts(db: SQLiteDatabase, companyId: EntityId): Promise<Contact[]> {
  const rows = await db.getAllAsync<{
    id: string;
    company_id: string;
    name: string;
    email: string | null;
    phone: string | null;
    gstin: string | null;
    address: string | null;
    state_code: string | null;
    source: string | null;
    notes: string | null;
    archived_at: string | null;
    created_at: string;
    updated_at: string;
  }>(
    `SELECT id, company_id, name, email, phone, gstin, address, state_code, source, notes, archived_at, created_at, updated_at
     FROM contacts
     WHERE company_id = ? AND archived_at IS NULL
     ORDER BY created_at DESC`,
    companyId,
  );
  return rows.map((row) => ({
    id: asEntityId(row.id),
    companyId: asEntityId(row.company_id),
    name: row.name,
    email: row.email,
    phone: row.phone,
    gstin: row.gstin,
    address: row.address,
    stateCode: row.state_code,
    source: row.source,
    notes: row.notes,
    archivedAt: row.archived_at,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }));
}
