import type { SQLiteDatabase } from 'expo-sqlite';
import { validateJob, type NewJob } from '../domain/companies';
import { asEntityId, asMinorUnits, type EntityId, type Job } from '../domain/types';

export async function createJob(db: SQLiteDatabase, input: NewJob, now = new Date().toISOString()): Promise<Job> {
  validateJob(input);
  const title = input.title.trim();
  const currency = (input.currency || 'INR').toUpperCase();
  const status = input.status || 'active';
  const timezone = input.timezone || 'Asia/Kolkata';
  const clientVisible = input.clientVisible ? 1 : 0;
  await db.runAsync(
    `INSERT INTO jobs (id, company_id, contact_id, stage_id, service_id, title, value_minor, currency, status, due_at, timezone, owner_user_id, client_visible, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    input.id,
    input.companyId,
    input.contactId,
    input.stageId,
    input.serviceId || null,
    title,
    input.valueMinor,
    currency,
    status,
    input.dueAt || null,
    timezone,
    input.ownerUserId || null,
    clientVisible,
    now,
    now,
  );
  return {
    id: input.id,
    companyId: input.companyId,
    contactId: input.contactId,
    stageId: input.stageId,
    serviceId: input.serviceId || null,
    title,
    valueMinor: asMinorUnits(input.valueMinor),
    currency,
    status,
    dueAt: input.dueAt || null,
    timezone,
    ownerUserId: input.ownerUserId || null,
    clientVisible: Boolean(clientVisible),
    createdAt: now,
    updatedAt: now,
  };
}

export async function listJobs(db: SQLiteDatabase, companyId: EntityId): Promise<Job[]> {
  const rows = await db.getAllAsync<{
    id: string;
    company_id: string;
    contact_id: string;
    stage_id: string;
    service_id: string | null;
    title: string;
    value_minor: number;
    currency: string;
    status: Job['status'];
    due_at: string | null;
    timezone: string;
    owner_user_id: string | null;
    client_visible: number;
    created_at: string;
    updated_at: string;
  }>(
    `SELECT id, company_id, contact_id, stage_id, service_id, title, value_minor, currency, status, due_at, timezone, owner_user_id, client_visible, created_at, updated_at
     FROM jobs
     WHERE company_id = ?
     ORDER BY created_at DESC`,
    companyId,
  );
  return rows.map((row) => ({
    id: asEntityId(row.id),
    companyId: asEntityId(row.company_id),
    contactId: asEntityId(row.contact_id),
    stageId: asEntityId(row.stage_id),
    serviceId: row.service_id ? asEntityId(row.service_id) : null,
    title: row.title,
    valueMinor: asMinorUnits(row.value_minor),
    currency: row.currency,
    status: row.status,
    dueAt: row.due_at,
    timezone: row.timezone,
    ownerUserId: row.owner_user_id ? asEntityId(row.owner_user_id) : null,
    clientVisible: Boolean(row.client_visible),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }));
}
