import type { SQLiteDatabase } from "expo-sqlite";
import { asEntityId, type EntityId } from "../domain/types";

export type SavingsGoal = {
  id: EntityId;
  ownerUserId: EntityId;
  name: string;
  targetAmountMinor: number;
  savedAmountMinor: number;
  currency: string;
  targetDate: string | null;
};

export async function listSavingsGoals(db: SQLiteDatabase, ownerUserId: string): Promise<SavingsGoal[]> {
  const rows = await db.getAllAsync<{ id: string; owner_user_id: string; name: string; target_amount_minor: number; saved_amount_minor: number; currency: string; target_date: string | null }>(
    "SELECT id, owner_user_id, name, target_amount_minor, saved_amount_minor, currency, target_date FROM savings_goals WHERE owner_user_id = ? ORDER BY created_at DESC",
    ownerUserId,
  );
  return rows.map(row => ({ id: asEntityId(row.id), ownerUserId: asEntityId(row.owner_user_id), name: row.name, targetAmountMinor: row.target_amount_minor, savedAmountMinor: row.saved_amount_minor, currency: row.currency, targetDate: row.target_date }));
}

export async function createSavingsGoal(db: SQLiteDatabase, goal: SavingsGoal): Promise<void> {
  if (!goal.name.trim() || !Number.isSafeInteger(goal.targetAmountMinor) || goal.targetAmountMinor <= 0) throw new Error("Enter a goal name and a target greater than zero");
  await db.runAsync(
    "INSERT INTO savings_goals (id, owner_user_id, name, target_amount_minor, saved_amount_minor, currency, target_date, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
    goal.id, goal.ownerUserId, goal.name.trim(), goal.targetAmountMinor, Math.max(0, goal.savedAmountMinor), goal.currency, goal.targetDate, new Date().toISOString(), new Date().toISOString(),
  );
}

export async function addSavingsContribution(db: SQLiteDatabase, ownerUserId: string, goalId: string, amountMinor: number): Promise<void> {
  if (!Number.isSafeInteger(amountMinor) || amountMinor <= 0) throw new Error("Contribution must be greater than zero");
  await db.runAsync(
    "UPDATE savings_goals SET saved_amount_minor = saved_amount_minor + ?, updated_at = ? WHERE id = ? AND owner_user_id = ?",
    amountMinor, new Date().toISOString(), goalId, ownerUserId,
  );
}
