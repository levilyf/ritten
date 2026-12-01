import { useEffect, useRef, useState } from 'react';
import {
  AccessibilityInfo,
  Animated,
  Easing,
  StyleSheet,
  Text,
  View,
  type DimensionValue,
  type ViewStyle,
} from 'react-native';
import { colors, radii, spacing } from '../design/tokens';

type SkeletonProps = {
  width?: DimensionValue;
  height?: number;
  radius?: number;
  style?: ViewStyle;
};

export function Skeleton({ width = '100%', height = 14, radius = radii.sm, style }: SkeletonProps) {
  const progress = useRef(new Animated.Value(0)).current;
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    let mounted = true;
    void AccessibilityInfo.isReduceMotionEnabled().then((enabled) => {
      if (mounted) setReduceMotion(enabled);
    }).catch(() => undefined);
    const subscription = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduceMotion);
    return () => {
      mounted = false;
      subscription.remove();
    };
  }, []);

  useEffect(() => {
    if (reduceMotion) {
      progress.stopAnimation();
      progress.setValue(0.5);
      return;
    }
    const animation = Animated.loop(Animated.timing(progress, {
      toValue: 1,
      duration: 1250,
      easing: Easing.linear,
      useNativeDriver: true,
    }));
    animation.start();
    return () => animation.stop();
  }, [progress, reduceMotion]);

  const translateX = progress.interpolate({ inputRange: [0, 1], outputRange: [-180, 360] });

  return (
    <View accessible={false} style={[styles.skeleton, { width, height, borderRadius: radius }, style]}>
      <Animated.View
        pointerEvents="none"
        style={[styles.shimmer, { transform: [{ translateX }] }]}
      />
    </View>
  );
}

export function SkeletonText({ width = '65%', height = 12 }: { width?: DimensionValue; height?: number }) {
  return <Skeleton width={width} height={height} radius={6} />;
}

export function LaunchLoading() {
  return (
    <View style={styles.launch}>
      <Text style={styles.wordmark}>scout.</Text>
      <Text style={styles.tagline}>KNOW YOUR MONEY.</Text>
      <LoopingLoader size={28} />
    </View>
  );
}

export function LoopingLoader({ size = 26 }: { size?: number }) {
  const rotation = useRef(new Animated.Value(0)).current;
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    let mounted = true;
    void AccessibilityInfo.isReduceMotionEnabled().then((enabled) => {
      if (mounted) setReduceMotion(enabled);
    }).catch(() => undefined);
    const subscription = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduceMotion);
    return () => {
      mounted = false;
      subscription.remove();
    };
  }, []);

  useEffect(() => {
    if (reduceMotion) {
      rotation.stopAnimation();
      rotation.setValue(0);
      return;
    }
    const animation = Animated.loop(Animated.timing(rotation, {
      toValue: 1,
      duration: 850,
      easing: Easing.linear,
      useNativeDriver: true,
    }));
    animation.start();
    return () => animation.stop();
  }, [rotation, reduceMotion]);

  const rotate = rotation.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });

  return (
    <Animated.View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel="Loading"
      style={[
        styles.loader,
        { width: size, height: size, borderRadius: size / 2, borderWidth: Math.max(2, size / 11) },
        { transform: [{ rotate }] },
      ]}
    />
  );
}

function SkeletonRow() {
  return (
    <View style={styles.row}>
      <Skeleton width={42} height={42} radius={21} />
      <View style={styles.rowCopy}>
        <SkeletonText width="48%" height={13} />
        <SkeletonText width="30%" height={10} />
      </View>
      <View style={styles.rowAmount}>
        <Skeleton width={64} height={13} />
        <Skeleton width={42} height={9} />
      </View>
    </View>
  );
}

export function HomeLoadingSkeleton() {
  return (
    <View style={styles.screenSkeleton}>
      <View style={styles.header}>
        <Skeleton width={104} height={22} />
        <Skeleton width={38} height={38} radius={19} />
      </View>
      <View style={styles.balanceCard}>
        <SkeletonText width="34%" height={11} />
        <Skeleton width={190} height={38} radius={8} />
        <View style={styles.balanceFooter}>
          <Skeleton width={90} height={12} />
          <Skeleton width={74} height={12} />
        </View>
      </View>
      <View style={styles.quickActions}>
        {[0, 1, 2, 3].map((item) => <View key={item} style={styles.quickAction}><Skeleton width={42} height={42} radius={21} /><Skeleton width={48} height={9} /></View>)}
      </View>
      <View style={styles.sectionHeader}><Skeleton width={116} height={17} /><Skeleton width={52} height={11} /></View>
      <Skeleton width="100%" height={112} radius={radii.lg} />
      <View style={styles.sectionHeader}><Skeleton width={132} height={17} /><Skeleton width={52} height={11} /></View>
      {[0, 1, 2].map((item) => <SkeletonRow key={item} />)}
    </View>
  );
}

export function ActivityLoadingSkeleton() {
  return (
    <View style={styles.screenSkeleton}>
      <View style={styles.header}>
        <View style={styles.headerCopy}><Skeleton width={116} height={25} /><SkeletonText width={190} /></View>
        <Skeleton width={40} height={40} radius={20} />
      </View>
      <View style={styles.filters}>
        {[64, 82, 72, 84].map((width, index) => <Skeleton key={index} width={width} height={34} radius={18} />)}
      </View>
      <SkeletonText width={106} height={13} />
      {[0, 1, 2, 3, 4].map((item) => <SkeletonRow key={item} />)}
    </View>
  );
}

export function BudgetsLoadingSkeleton() {
  return (
    <View style={styles.screenSkeleton}>
      <Skeleton width={118} height={25} />
      <View style={styles.budgetCard}>
        <SkeletonText width="35%" />
        <Skeleton width={164} height={34} />
        <Skeleton width="100%" height={8} radius={4} />
        <View style={styles.balanceFooter}><Skeleton width={86} height={11} /><Skeleton width={38} height={11} /></View>
      </View>
      <Skeleton width={112} height={18} />
      {[0, 1, 2, 3].map((item) => <SkeletonRow key={item} />)}
    </View>
  );
}

const styles = StyleSheet.create({
  launch: { alignItems: 'center', backgroundColor: colors.background, flex: 1, justifyContent: 'center', gap: spacing.xs },
  wordmark: { color: colors.primaryText, fontSize: 28, fontWeight: '600', letterSpacing: -0.8 },
  tagline: { color: colors.mutedText, fontSize: 9, letterSpacing: 2, marginBottom: spacing.xxl },
  skeleton: { backgroundColor: colors.elevated, overflow: 'hidden' },
  shimmer: {
    backgroundColor: 'rgba(255,255,255,0.11)',
    height: '100%',
    left: 0,
    opacity: 0.9,
    position: 'absolute',
    top: 0,
    width: 110,
  },
  loader: {
    borderColor: 'rgba(255,255,255,0.16)',
    borderRightColor: colors.primaryText,
    borderTopColor: colors.primaryText,
  },
  screenSkeleton: { flex: 1, gap: spacing.lg, paddingTop: spacing.md },
  header: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between' },
  headerCopy: { flex: 1, gap: spacing.xs },
  balanceCard: { backgroundColor: colors.surface, borderColor: colors.border, borderRadius: radii.lg, borderWidth: 1, gap: spacing.md, padding: spacing.lg },
  balanceFooter: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between' },
  quickActions: { flexDirection: 'row', justifyContent: 'space-between' },
  quickAction: { alignItems: 'center', gap: spacing.xs },
  sectionHeader: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between' },
  row: { alignItems: 'center', flexDirection: 'row', gap: spacing.md, minHeight: 54 },
  rowCopy: { flex: 1, gap: spacing.xs },
  rowAmount: { alignItems: 'flex-end', gap: spacing.xs },
  filters: { flexDirection: 'row', gap: spacing.xs },
  budgetCard: { backgroundColor: colors.surface, borderColor: colors.border, borderRadius: radii.lg, borderWidth: 1, gap: spacing.md, padding: spacing.lg },
});
