import type { SQLiteDatabase } from 'expo-sqlite';
import { validateCompany, type NewCompany } from '../domain/companies';
import { asEntityId, asMinorUnits, type Company, type Currency, type EntityId } from '../domain/types';

export async function createCompany(db: SQLiteDatabase, input: NewCompany, now = new Date().toISOString()): Promise<Company> {
  validateCompany(input);
  const displayName = input.displayName.trim();
  const legalName = input.legalName?.trim() || null;
  const gstin = input.gstin?.trim().toUpperCase() || null;
  const address = input.address?.trim() || null;
  const stateCode = input.stateCode?.trim() || null;
  const currency = (input.currency || 'INR').toUpperCase();
  await db.withTransactionAsync(async () => {
    await db.runAsync(
      'INSERT INTO companies (id, owner_user_id, display_name, legal_name, gstin, address, state_code, currency, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      input.id,
      input.ownerUserId,
      displayName,
      legalName,
      gstin,
      address,
      stateCode,
      currency,
      now,
      now,
    );
    await db.runAsync(
      'INSERT INTO memberships (company_id, user_id, role, status, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?)',
      input.id,
      input.ownerUserId,
      'owner',
      'active',
      now,
      now,
    );
  });
  return {
    id: input.id,
    ownerUserId: input.ownerUserId,
    displayName,
    legalName,
    gstin,
    address,
    stateCode,
    currency,
    createdAt: now,
    updatedAt: now,
  };
}

export async function listCompaniesForUser(db: SQLiteDatabase, userId: EntityId): Promise<Company[]> {
  const rows = await db.getAllAsync<{
    id: string;
    owner_user_id: string;
    display_name: string;
    legal_name: string | null;
    gstin: string | null;
    address: string | null;
    state_code: string | null;
    currency: string;
    created_at: string;
    updated_at: string;
  }>(
    `SELECT c.id, c.owner_user_id, c.display_name, c.legal_name, c.gstin, c.address, c.state_code, c.currency, c.created_at, c.updated_at
     FROM companies c
     JOIN memberships m ON m.company_id = c.id
     WHERE m.user_id = ? AND m.status = 'active'
     ORDER BY c.created_at`,
    userId,
  );
  return rows.map((row) => ({
    id: asEntityId(row.id),
    ownerUserId: asEntityId(row.owner_user_id),
    displayName: row.display_name,
    legalName: row.legal_name,
    gstin: row.gstin,
    address: row.address,
    stateCode: row.state_code,
    currency: row.currency as Currency,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }));
}
