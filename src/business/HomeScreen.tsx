import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors, radii, spacing, typography } from '../design/tokens';
import { openDatabase } from '../database/client';
import { listCompaniesForUser } from '../database/companies';
import { listContacts } from '../database/contacts';
import { listJobs } from '../database/jobs';
import { asEntityId } from '../domain/types';
import { CenteredState, Screen } from '../ui/primitives';

export function HomeScreen({ ownerUserId, companyId, onOpenClients, onOpenJobs }: { ownerUserId: string; companyId: string | null; onOpenClients?: () => void; onOpenJobs?: () => void }) {
  const [state, setState] = useState<{ companyName: string; clients: number; jobs: number } | null>(null);

  useEffect(() => {
    let active = true;
    void openDatabase()
      .then(async (db) => {
        const companies = await listCompaniesForUser(db, asEntityId(ownerUserId));
        const company = companies.find((item) => item.id === companyId) ?? companies[0];
        if (!company) return null;
        const [clients, jobs] = await Promise.all([
          listContacts(db, company.id),
          listJobs(db, company.id),
        ]);
        return { companyName: company.displayName, clients: clients.length, jobs: jobs.length };
      })
      .then((next) => { if (active) setState(next); })
      .catch(() => { if (active) setState({ companyName: 'Your business', clients: 0, jobs: 0 }); });
    return () => { active = false; };
  }, [ownerUserId, companyId]);

  if (!state) return <Screen><CenteredState loading title="Loading business" /></Screen>;

  return (
    <Screen style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.eyebrow}>RITTEN</Text>
        <Text style={styles.title}>{state.companyName}</Text>
        <Text style={styles.subtitle}>Client work and money, in one flow.</Text>
        <View style={styles.metrics}>
          <View style={styles.metric}><Text style={styles.metricValue}>{state.clients}</Text><Text style={styles.metricLabel}>Clients</Text></View>
          <View style={styles.metric}><Text style={styles.metricValue}>{state.jobs}</Text><Text style={styles.metricLabel}>Jobs</Text></View>
          <View style={styles.metric}><Text style={styles.metricValue}>0</Text><Text style={styles.metricLabel}>Overdue</Text></View>
        </View>
        <View style={styles.next}>
          <Text style={styles.nextTitle}>Next vertical slice</Text>
          <Text style={styles.nextCopy}>Proposal → GST invoice → UPI request → follow-up.</Text>
        </View>
        <View style={styles.actions}>
          <Text accessibilityRole="button" onPress={onOpenClients} style={styles.action}>Manage clients</Text>
          <Text accessibilityRole="button" onPress={onOpenJobs} style={styles.action}>View jobs</Text>
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  screen: { paddingHorizontal: 0, paddingTop: 0, paddingBottom: 0 },
  content: { padding: spacing.lg, paddingBottom: spacing.xxl },
  eyebrow: { color: colors.mutedText, ...typography.label, letterSpacing: 2 },
  title: { color: colors.primaryText, ...typography.title, marginTop: spacing.sm },
  subtitle: { color: colors.secondaryText, ...typography.body, marginBottom: spacing.xl, marginTop: spacing.xs },
  metrics: { flexDirection: 'row', gap: spacing.sm },
  metric: { backgroundColor: colors.elevated, borderColor: colors.border, borderRadius: radii.md, borderWidth: 1, flex: 1, padding: spacing.md },
  metricValue: { color: colors.primaryText, ...typography.amount, fontSize: 24 },
  metricLabel: { color: colors.mutedText, ...typography.metadata, marginTop: spacing.xs },
  next: { backgroundColor: colors.surface, borderColor: colors.border, borderRadius: radii.lg, borderWidth: 1, marginTop: spacing.xl, padding: spacing.lg },
  nextTitle: { color: colors.primaryText, ...typography.section },
  nextCopy: { color: colors.secondaryText, ...typography.body, marginTop: spacing.sm },
  actions: { flexDirection: 'row', gap: spacing.md, marginTop: spacing.xl },
  action: { color: colors.primaryText, ...typography.label, paddingVertical: spacing.md },
});
