# Ritten migration map

Audit of inherited `levilyf/scout` repository. Goal: preserve technical foundation, remove personal-finance product surface, avoid rewriting working infrastructure.

## Source repository

- GitHub: `levilyf/scout`
- Branch inspected: `main`
- Existing foundation: Expo / React Native / TypeScript, Supabase Auth, SQLite local-first, Vitest, GitHub Actions CI + Android APK build.
- Source status at inspection: personal-finance app with social layer; product direction conflicts with Ritten client-operations product.

## Classification

### Reuse unchanged

| Path/area | Why |
|---|---|
| `.github/workflows/ci.yml` | Typecheck/lint/test/Expo Doctor workflow works; rename artifact/app labels later. |
| `.github/workflows/android-apk.yml` | Android debug APK pipeline works; rename app/artifact. |
| `package.json` / `pnpm-lock.yaml` | Expo SDK, React Native, TypeScript, Vitest, Supabase client, SecureStore, SQLite, Linking, WebBrowser. Rename package. |
| `tsconfig.json` | Strict TypeScript baseline. |
| `src/auth/contracts.ts` | Provider-neutral auth/session contract. |
| `src/auth/secureSession.ts` | SecureStore session persistence; rename key prefix. |
| `src/auth/sessionManager.ts` | Session hydration/refresh boundary. |
| `src/auth/routeGuard.ts` | Auth route state guard. |
| `src/auth/accountLinking.ts` | Verified identity/account-link boundary. |
| `src/auth/deletion.ts` | Provider-independent deletion contract. |
| `src/auth/supabase.ts` | Supabase Auth adapter; rename storage prefix and app-specific messaging. |
| `src/auth/supabaseEvents.ts` | Auth event handling. |
| `src/design/tokens.ts` | Base token pattern; replace palette/typography with Ritten identity, preserve structure. |
| `src/ui/primitives.tsx` | Reusable accessible primitives; extend as needed. |
| `src/ui/loading.tsx` | Loading/skeleton primitives; adapt visual identity. |
| `src/ui/Icon.tsx` | Consistent outline icon family; expand client-operations icons. |
| `src/database/client.ts` | SQLite open/migrate pattern; rename DB. |
| `src/database/migrations.ts` | Versioned additive migration pattern; replace schema for Ritten domain. |
| `src/domain/money.ts` / `src/domain/types.ts` | Integer-paise money primitives; keep and extend with tax types. |
| `src/database/accountIsolation.ts` | Owner isolation helper pattern; adapt to business/role scope. |
| `src/onboarding/validation.ts` | Validation style; replace with business/GST/phone validation. |
| `src/finance/export.ts` | CSV export pattern; adapt to Ritten reports. |

### Adapt

| Path/area | Changes |
|---|---|
| `App.tsx` | Replace route tree with business setup, clients, pipeline, jobs, documents, invoices, payments, calendar, more. |
| `src/onboarding/OnboardingScreen.tsx` | Replace profile/social onboarding with business setup + first client/proposal. |
| `src/onboarding/persistence.ts` | Business onboarding persistence. |
| `src/auth/AuthScreen.tsx` | Copy/branding for Ritten; preserve Supabase flow and validation. |
| `src/auth/RecoveryScreen.tsx` | Branding and copy; preserve provider flow. |
| `src/navigation/NavigationShell.tsx` | Home, Clients, Jobs, Calendar, More. |
| `src/navigation/routes.ts` | Ritten route map. |
| `src/database/transactions.ts` | Replace personal transactions with job/document/invoice/payment repositories. |
| `src/domain/transactions.ts` | Replace with Ritten state-machine modules. |
| `src/finance/ActivityScreen.tsx` | Replace with inquiry/job activity feed. |
| `src/finance/HomeScreen.tsx` | Replace personal balance/chart widgets with client-operations dashboard. |
| `src/finance/exportFile.ts` | Ritten export file naming and scope. |
| `src/auth/authorization.ts` | Business/role/client-link authorization. |
| `src/auth/security.test.ts` | Ritten threat boundaries. |

### Remove or quarantine

| Path/area | Reason |
|---|---|
| Personal finance screens: Home balance widgets, transactions, budgets, savings goals, accounts | Wrong product. |
| Transaction detection/pending-review flow | Wrong product. SMS/notification ingestion explicitly unrelated. |
| Social feed/friends/posts | Wrong product. Ritten collaboration/team replaces social graph. |
| Personal finance SQLite tables: accounts, transactions, categories, budgets, savings_goals | Superseded by company/contact/inquiry/service/job domain. |
| Personal onboarding profile/username/currency/privacy-acknowledgement | Superseded by business setup. |
| Personal finance exports | Superseded by Ritten reports. |

### Defer until Ritten core retains

| Path/area | Reason |
|---|---|
| Public OAuth API | No partner demand yet. |
| Visual automation builder | Fixed recipes first. |
| Native iOS | Android first. |
| E-signature/e-invoice GSP | Provider approval/legal gates. |
| Multi-company | Owner/product gate. |
| AI chat/assistant/lead enrichment | Data/workflow foundation missing. |
| Full ledger/accounting | Explicit non-goal. |

## Import strategy

1. Fetch `levilyf/scout` from GitHub into this repository.
2. Preserve Scout history as imported upstream commit(s) or merge history without rewriting original commits.
3. Create `feature/ritten-pivot` branch from imported `main`.
4. Apply classification above in focused commits.
5. Keep reusable tests passing throughout; delete personal-finance tests with removed modules.
6. Add Ritten domain tests test-first.
7. Main remains buildable after each commit.
8. Merge to `main` only after CI and Android APK workflow pass.

## Important migration risks

- Scout has many incomplete/personal-finance-specific screens; deleting them can reveal missing imports. Use typecheck after each focused removal.
- Supabase project currently named Scout and empty public schema. Auth config exists; hosted business schema still open.
- `App.tsx` is large route switch; do not grow it. Split route screens and shell by domain as part of pivot.
- Existing local DB name `scout.db`; migrate to `ritten.db` with fresh schema, no need to migrate personal finance records.
- Existing visual reference is Scout personal-finance/social board; it is not Ritten product contract.
- Existing Supabase leaked-password protection warning must be fixed before production.
