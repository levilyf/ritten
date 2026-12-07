# Ritten Autonomous Agent Workflow

Multi-session operating procedure. Owner does not restate project each session.

## 1. Session start

1. Read `AGENTS.md`.
2. Read `docs/MASTER_PLAN.md`.
3. Read `docs/DECISIONS.md`.
4. Read `docs/EXECUTION_BACKLOG.md` and `docs/PROGRESS.md`.
5. Read relevant detailed specs for next task.
6. Inspect git status and recent commits.
7. Continue first unblocked backlog task.

Do not ask what to work on when backlog has unblocked task.

## 2. Task execution loop

1. State task ID and acceptance criteria in work notes.
2. Inspect relevant code/tests before editing.
3. Make smallest coherent implementation.
4. Add/update tests.
5. Run relevant checks.
6. For UI, run app on Android and capture/compare screenshots when visual contract exists.
7. Update docs/decision records if behavior/architecture/scope changed.
8. Update backlog and append progress entry.
9. Commit with conventional specific message.
10. Report exact changes, actual check results, remaining issues.

Do not mark task complete when only part acceptance criteria satisfied.

## 3. Autonomy rules

### Agent may decide independently

- Internal component names and file organization.
- Reversible refactors preserving behavior.
- Test names and fixture structure.
- Small implementation details consistent with architecture.
- Error/empty-state copy not legally or financially consequential.
- Minor accessibility improvements.
- Dependency choices already compatible with stack when no new vendor or recurring cost.

Record meaningful choices in progress notes.

### Agent must ask before

- Selecting hosted database and Cloudflare service split.
- Activating live payments, WhatsApp, e-invoice, or paid vendor.
- Production Supabase auth/OAuth config.
- Legal/tax templates and claims.
- Domain purchase and production release.
- Retention/deletion policy.
- Paid pricing/refund policy.
- New analytics/AI/SMS vendor.
- Destructive migration/data deletion.
- New recurring cost.

### When blocked

- Record blocker and exact decision in `docs/DECISIONS.md`.
- Mark only dependent tasks blocked.
- Continue independent tasks.
- Ask one focused question with recommendation and trade-offs.
- Never repeatedly ask recorded decisions.

## 4. Repository hygiene

- Keep main buildable.
- Small focused commits.
- No secrets, credentials, signing keys, local databases, exports, or personal/client data.
- Do not modify lockfiles by hand.
- No large dependency upgrades without compatibility reason.
- No TODO placeholders in completed feature.
- Environment examples only, never real values.
- Synthetic fixtures visibly synthetic.
- Avoid unnecessary packages and architecture layers.

## 5. Required verification

Run relevant checks after every task. Before milestone, run all available:

- Install/lockfile validation.
- Typecheck.
- Lint.
- Unit/integration tests.
- Format check.
- Android build.
- Critical UI smoke tests.
- Screenshot comparison for visual changes.
- Security/authorization checks for API/data changes.

If command cannot run, report why and what remains unverified. Never invent results.

## 6. Progress format

Update `docs/PROGRESS.md` after each work session:

- Date.
- Task IDs.
- Files changed.
- Commands and exact results.
- Decisions.
- Blockers.
- Exact next task.

Newest entry first. Keep history.

## 7. Communication style

Direct, simple, actionable:

- What completed.
- What changed.
- What tested.
- What failed or uncertain.
- Next action.

No long progress narration. No owner micromanagement for routine work.
