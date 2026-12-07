import type { SQLiteDatabase } from 'expo-sqlite';
import { asEntityId, type EntityId, type InquiryStatus, type PipelineStage } from '../domain/types';

const DEFAULT_STAGES: { name: string; status: InquiryStatus }[] = [
  { name: 'New inquiry', status: 'new' },
  { name: 'Contacted', status: 'contacted' },
  { name: 'Qualified', status: 'qualified' },
  { name: 'Proposal sent', status: 'proposal_sent' },
  { name: 'Won', status: 'won' },
  { name: 'Lost', status: 'lost' },
];

export async function createDefaultPipeline(db: SQLiteDatabase, companyId: EntityId, now = new Date().toISOString()): Promise<PipelineStage[]> {
  const stages: PipelineStage[] = [];
  await db.withTransactionAsync(async () => {
    for (const [position, stage] of DEFAULT_STAGES.entries()) {
      const id = asEntityId(`stage-${companyId}-${position + 1}`);
      await db.runAsync(
        'INSERT INTO pipeline_stages (id, company_id, name, position, status, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
        id,
        companyId,
        stage.name,
        position + 1,
        stage.status,
        now,
        now,
      );
      stages.push({ id, companyId, name: stage.name, position: position + 1, status: stage.status });
    }
  });
  return stages;
}

export async function listPipelineStages(db: SQLiteDatabase, companyId: EntityId): Promise<PipelineStage[]> {
  const rows = await db.getAllAsync<{ id: string; company_id: string; name: string; position: number; status: InquiryStatus }>(
    'SELECT id, company_id, name, position, status FROM pipeline_stages WHERE company_id = ? ORDER BY position',
    companyId,
  );
  return rows.map((row) => ({ id: asEntityId(row.id), companyId: asEntityId(row.company_id), name: row.name, position: row.position, status: row.status }));
}
