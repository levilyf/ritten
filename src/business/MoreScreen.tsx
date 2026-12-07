import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { ImportScreen } from './ImportScreen';
import { colors, radii, spacing, typography } from '../design/tokens';
import { AppIcon } from '../ui/Icon';
import { Screen } from '../ui/primitives';

export function MoreScreen({ onOpenAccount, onOpenSupport }: { onOpenAccount?: () => void; onOpenSupport?: () => void }) {
  return (
    <Screen style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>More</Text>
        <View style={styles.group}>
          <Pressable accessibilityRole="button" onPress={onOpenAccount} style={styles.row}><AppIcon name="settings" size={19} color={colors.secondaryText} /><Text style={styles.label}>Business settings</Text><AppIcon name="chevron-right" size={18} color={colors.mutedText} /></Pressable>
          <Pressable accessibilityRole="button" onPress={onOpenSupport} style={styles.row}><AppIcon name="help-circle" size={19} color={colors.secondaryText} /><Text style={styles.label}>Help and support</Text><AppIcon name="chevron-right" size={18} color={colors.mutedText} /></Pressable>
        </View>
        <View style={styles.group}>
          <Pressable accessibilityRole="button" onPress={() => {}} style={styles.row}><AppIcon name="download" size={19} color={colors.secondaryText} /><Text style={styles.label}>Import contacts / services</Text><AppIcon name="chevron-right" size={18} color={colors.mutedText} /></Pressable>
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  screen: { paddingHorizontal: 0, paddingTop: 0, paddingBottom: 0 },
  content: { padding: spacing.lg, paddingBottom: spacing.xxl },
  title: { color: colors.primaryText, ...typography.section, marginBottom: spacing.xl },
  group: { backgroundColor: colors.elevated, borderColor: colors.border, borderRadius: radii.lg, borderWidth: 1, overflow: 'hidden' },
  row: { alignItems: 'center', borderBottomColor: colors.border, borderBottomWidth: StyleSheet.hairlineWidth, flexDirection: 'row', minHeight: 58, paddingHorizontal: spacing.md },
  label: { color: colors.primaryText, ...typography.body, flex: 1, marginLeft: spacing.md },
});
