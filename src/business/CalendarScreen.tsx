import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '../design/tokens';
import { CenteredState, Screen } from '../ui/primitives';

export function CalendarScreen() {
  return (
    <Screen>
      <View style={styles.content}>
        <Text style={styles.title}>Calendar</Text>
        <CenteredState title="Scheduling comes next" description="Availability, session types, and booking links arrive after quote-to-paid flow." />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { flex: 1, padding: spacing.lg },
  title: { color: colors.primaryText, ...typography.section },
});
