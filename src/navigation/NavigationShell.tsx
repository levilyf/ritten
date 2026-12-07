import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { ReactNode } from 'react';
import { colors, typography } from '../design/tokens';
import type { Tab } from './routes';
import { Screen } from '../ui/primitives';
import { AppIcon, type IconName } from '../ui/Icon';

const items: { key: Tab; label: string; icon: IconName }[] = [
  { key: 'home', label: 'Home', icon: 'home' },
  { key: 'clients', label: 'Clients', icon: 'users' },
  { key: 'jobs', label: 'Jobs', icon: 'briefcase' },
  { key: 'calendar', label: 'Calendar', icon: 'calendar' },
  { key: 'more', label: 'More', icon: 'menu' },
];

export function BottomTabBar({ activeTab, onTabChange }: { activeTab: Tab; onTabChange?: (tab: Tab) => void }) {
  return (
    <View accessibilityRole="tablist" style={styles.tabBar}>
      {items.map((item) => {
        const selected = item.key === activeTab;
        return (
          <Pressable
            key={item.key}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            accessibilityLabel={item.label}
            onPress={() => onTabChange?.(item.key)}
            style={({ pressed }) => [styles.tab, pressed && styles.tabPressed]}
          >
            <View style={styles.iconSlot}>
              <AppIcon name={item.icon} size={20} color={selected ? colors.primaryText : colors.mutedText} />
            </View>
            <Text numberOfLines={1} style={[styles.label, selected && styles.selected]}>{item.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export function NavigationShell({ activeTab = 'home', onTabChange, homeContent, clientsContent, jobsContent, calendarContent, moreContent }: {
  activeTab?: Tab;
  onTabChange?: (tab: Tab) => void;
  homeContent?: ReactNode;
  clientsContent?: ReactNode;
  jobsContent?: ReactNode;
  calendarContent?: ReactNode;
  moreContent?: ReactNode;
}) {
  const content = activeTab === 'home'
    ? homeContent
    : activeTab === 'clients'
      ? clientsContent
      : activeTab === 'jobs'
        ? jobsContent
        : activeTab === 'calendar'
          ? calendarContent
          : moreContent;
  return (
    <Screen style={styles.screen}>
      <View style={styles.content}>{content}</View>
      <BottomTabBar activeTab={activeTab} onTabChange={onTabChange} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  screen: { paddingHorizontal: 0, paddingTop: 0, paddingBottom: 0 },
  content: { flex: 1 },
  tabBar: {
    alignItems: 'stretch',
    backgroundColor: colors.background,
    borderTopColor: colors.border,
    borderTopWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    minHeight: 64,
    paddingBottom: 4,
    paddingHorizontal: 4,
    paddingTop: 6,
  },
  tab: {
    alignItems: 'center',
    flex: 1,
    flexBasis: 0,
    gap: 2,
    justifyContent: 'center',
    minHeight: 54,
    minWidth: 0,
  },
  tabPressed: { opacity: 0.65 },
  iconSlot: {
    alignItems: 'center',
    height: 24,
    justifyContent: 'center',
    width: 24,
  },
  label: {
    color: colors.mutedText,
    ...typography.metadata,
    fontSize: 10,
    lineHeight: 14,
    textAlign: 'center',
  },
  selected: { color: colors.primaryText },
});
