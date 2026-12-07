import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors, radii, spacing, typography } from '../design/tokens';
import { openDatabase } from '../database/client';
import { listJobs } from '../database/jobs';
import { formatMoney } from '../domain/money';
import { asEntityId } from '../domain/types';
import type { Job } from '../domain/types';
import { CenteredState, Screen } from '../ui/primitives';

export function JobsScreen({ companyId }: { companyId: string }) {
  const [jobs, setJobs] = useState<Job[] | null>(null);

  useEffect(() => {
    let active = true;
    void openDatabase()
      .then((db) => listJobs(db, asEntityId(companyId)))
      .then((items) => { if (active) setJobs(items); })
      .catch(() => { if (active) setJobs([]); });
    return () => { active = false; };
  }, [companyId]);

  if (!jobs) return <Screen><CenteredState loading title="Loading jobs" /></Screen>;

  return (
    <Screen style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Jobs</Text>
        <Text style={styles.subtitle}>{jobs.length} active {jobs.length === 1 ? 'engagement' : 'engagements'}</Text>
        {jobs.length === 0 ? (
          <CenteredState title="No jobs yet" description="Convert an inquiry into a job to start proposal, invoice, and payment work." />
        ) : (
          <View style={styles.list}>
            {jobs.map((job) => (
              <View key={job.id} style={styles.row}>
                <View style={styles.copy}>
                  <Text style={styles.name}>{job.title}</Text>
                  <Text style={styles.metadata}>{job.status} · {job.timezone}</Text>
                </View>
                <Text style={styles.amount}>{formatMoney({ amountMinor: job.valueMinor, currency: job.currency })}</Text>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  screen: { paddingHorizontal: 0, paddingTop: 0, paddingBottom: 0 },
  content: { padding: spacing.lg, paddingBottom: spacing.xxl },
  title: { color: colors.primaryText, ...typography.section },
  subtitle: { color: colors.mutedText, ...typography.metadata, marginBottom: spacing.xl, marginTop: spacing.xs },
  list: { gap: spacing.sm },
  row: { alignItems: 'center', backgroundColor: colors.elevated, borderColor: colors.border, borderRadius: radii.md, borderWidth: 1, flexDirection: 'row', minHeight: 68, padding: spacing.md },
  copy: { flex: 1 },
  name: { color: colors.primaryText, ...typography.body, fontWeight: '500' },
  metadata: { color: colors.mutedText, ...typography.metadata, marginTop: 2 },
  amount: { color: colors.primaryText, ...typography.body, fontWeight: '500' },
});
