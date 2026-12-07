import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors, radii, spacing, typography } from '../design/tokens';
import { createContact, listContacts } from '../database/contacts';
import { openDatabase } from '../database/client';
import { asEntityId } from '../domain/types';
import type { Contact } from '../domain/types';
import { AppIcon } from '../ui/Icon';
import { CenteredState, Field, PrimaryButton, Screen } from '../ui/primitives';

export function ContactsScreen({ companyId }: { companyId: string }) {
  const [contacts, setContacts] = useState<Contact[] | null>(null);
  const [adding, setAdding] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    void openDatabase()
      .then((db) => listContacts(db, asEntityId(companyId)))
      .then((items) => { if (active) setContacts(items); })
      .catch(() => { if (active) setContacts([]); });
    return () => { active = false; };
  }, [companyId]);

  async function save() {
    setError(null);
    try {
      const db = await openDatabase();
      await createContact(db, {
        id: asEntityId(`contact-${Date.now()}`),
        companyId: asEntityId(companyId),
        name,
        email: email || null,
        phone: phone || null,
      });
      setName('');
      setEmail('');
      setPhone('');
      setAdding(false);
      setContacts(await listContacts(db, asEntityId(companyId)));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not add client');
    }
  }

  if (!contacts) return <Screen><CenteredState loading title="Loading clients" /></Screen>;

  return (
    <Screen style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>Clients</Text>
            <Text style={styles.subtitle}>{contacts.length} active {contacts.length === 1 ? 'client' : 'clients'}</Text>
          </View>
          <Pressable accessibilityRole="button" accessibilityLabel="Add client" onPress={() => setAdding((value) => !value)} style={styles.addButton}>
            <AppIcon name="plus" size={20} color={colors.background} />
          </Pressable>
        </View>

        {adding ? (
          <View style={styles.form}>
            <Field label="Name" onChangeText={setName} placeholder="Client name" value={name} />
            <Field label="Email" autoCapitalize="none" keyboardType="email-address" onChangeText={setEmail} placeholder="name@company.com" value={email} />
            <Field label="WhatsApp number" keyboardType="phone-pad" onChangeText={setPhone} placeholder="+91 98765 43210" value={phone} />
            {error ? <Text accessibilityRole="alert" style={styles.error}>{error}</Text> : null}
            <PrimaryButton disabled={!name.trim()} onPress={() => void save()}>Save client</PrimaryButton>
          </View>
        ) : null}

        {contacts.length === 0 ? (
          <CenteredState title="No clients yet" description="Add your first client to start a job." />
        ) : (
          <View style={styles.list}>
            {contacts.map((contact) => (
              <View key={contact.id} style={styles.row}>
                <View style={styles.avatar}><Text style={styles.avatarText}>{contact.name.slice(0, 1).toUpperCase()}</Text></View>
                <View style={styles.copy}>
                  <Text style={styles.name}>{contact.name}</Text>
                  <Text style={styles.metadata}>{contact.email || contact.phone || 'No contact details'}</Text>
                </View>
                <AppIcon name="chevron-right" size={18} color={colors.mutedText} />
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
  header: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', marginBottom: spacing.xl },
  title: { color: colors.primaryText, ...typography.section },
  subtitle: { color: colors.mutedText, ...typography.metadata, marginTop: spacing.xs },
  addButton: { alignItems: 'center', backgroundColor: colors.primaryText, borderRadius: radii.pill, height: 44, justifyContent: 'center', width: 44 },
  form: { backgroundColor: colors.surface, borderColor: colors.border, borderRadius: radii.lg, borderWidth: 1, marginBottom: spacing.xl, padding: spacing.md },
  error: { color: colors.danger, ...typography.metadata, marginBottom: spacing.md },
  list: { gap: spacing.sm },
  row: { alignItems: 'center', backgroundColor: colors.elevated, borderColor: colors.border, borderRadius: radii.md, borderWidth: 1, flexDirection: 'row', minHeight: 68, padding: spacing.md },
  avatar: { alignItems: 'center', backgroundColor: colors.background, borderRadius: 20, height: 40, justifyContent: 'center', width: 40 },
  avatarText: { color: colors.primaryText, ...typography.body, fontWeight: '600' },
  copy: { flex: 1, marginLeft: spacing.md },
  name: { color: colors.primaryText, ...typography.body, fontWeight: '500' },
  metadata: { color: colors.mutedText, ...typography.metadata, marginTop: 2 },
});
