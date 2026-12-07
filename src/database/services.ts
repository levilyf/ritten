import type { SQLiteDatabase } from 'expo-sqlite';
import { validateService, type NewService } from '../domain/companies';
import { asEntityId, asMinorUnits, type EntityId, type Service } from '../domain/types';

export async function createService(db: SQLiteDatabase, input: NewService, now = new Date().toISOString()): Promise<Service> {
  validateService(input);
  const name = input.name.trim();
  const currency = (input.currency || 'INR').toUpperCase();
  const taxRateBasisPoints = input.taxRateBasisPoints ?? 0;
  const depositPercentageBasisPoints = input.depositPercentageBasisPoints ?? 0;
  const unit = input.unit || 'project';
  const description = input.description?.trim() || null;
  const hsnSac = input.hsnSac?.trim() || null;
  await db.runAsync(
    `INSERT INTO services (id, company_id, name, description, unit, default_price_minor, currency, tax_rate_basis_points, hsn_sac, deposit_percentage_basis_points, archived_at, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NULL, ?, ?)`,
    input.id,
    input.companyId,
    name,
    description,
    unit,
    input.defaultPriceMinor,
    currency,
    taxRateBasisPoints,
    hsnSac,
    depositPercentageBasisPoints,
    now,
    now,
  );
  return {
    id: input.id,
    companyId: input.companyId,
    name,
    description,
    unit,
    defaultPriceMinor: asMinorUnits(input.defaultPriceMinor),
    currency,
    taxRateBasisPoints,
    hsnSac,
    depositPercentageBasisPoints,
    archivedAt: null,
    createdAt: now,
    updatedAt: now,
  };
}

export async function listServices(db: SQLiteDatabase, companyId: EntityId): Promise<Service[]> {
  const rows = await db.getAllAsync<{
    id: string;
    company_id: string;
    name: string;
    description: string | null;
    unit: string;
    default_price_minor: number;
    currency: string;
    tax_rate_basis_points: number;
    hsn_sac: string | null;
    deposit_percentage_basis_points: number;
    archived_at: string | null;
    created_at: string;
    updated_at: string;
  }>(
    `SELECT id, company_id, name, description, unit, default_price_minor, currency, tax_rate_basis_points, hsn_sac, deposit_percentage_basis_points, archived_at, created_at, updated_at
     FROM services
     WHERE company_id = ? AND archived_at IS NULL
     ORDER BY created_at DESC`,
    companyId,
  );
  return rows.map((row) => ({
    id: asEntityId(row.id),
    companyId: asEntityId(row.company_id),
    name: row.name,
    description: row.description,
    unit: row.unit,
    defaultPriceMinor: asMinorUnits(row.default_price_minor),
    currency: row.currency,
    taxRateBasisPoints: row.tax_rate_basis_points,
    hsnSac: row.hsn_sac,
    depositPercentageBasisPoints: row.deposit_percentage_basis_points,
    archivedAt: row.archived_at,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }));
}
