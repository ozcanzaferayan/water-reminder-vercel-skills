import { memo } from 'react';
import { StyleSheet, View, ScrollView, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SymbolView } from 'expo-symbols';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, Spacing } from '@/constants/theme';
import { useTotalWater, useDailyGoal, useTodayEntries, useWaterProgress } from '@/store/water-store';

const TipCard = memo(function TipCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <ThemedView type="backgroundElement" style={styles.tipCard}>
      <View style={styles.tipIconContainer}>
        <SymbolView
          name="lightbulb.fill"
          size={24}
          tintColor="#4A9FD4"
          weight="medium"
          fallback={<Text style={styles.fallbackIcon}>💡</Text>}
        />
      </View>
      <View style={styles.tipContent}>
        <ThemedText style={styles.tipTitle}>{title}</ThemedText>
        <ThemedText style={styles.tipDescription} themeColor="textSecondary">
          {description}
        </ThemedText>
      </View>
    </ThemedView>
  );
});

const StatCard = memo(function StatCard({
  label,
  value,
  unit,
  color,
}: {
  label: string;
  value: string | number;
  unit?: string;
  color?: string;
}) {
  return (
    <ThemedView type="backgroundElement" style={styles.statCard}>
      <ThemedText style={styles.statLabel} themeColor="textSecondary">
        {label}
      </ThemedText>
      <View style={styles.statValueContainer}>
        <ThemedText style={[styles.statValue, color ? { color } : undefined]}>
          {value}
        </ThemedText>
        {unit ? (
          <ThemedText style={styles.statUnit} themeColor="textSecondary">
            {unit}
          </ThemedText>
        ) : null}
      </View>
    </ThemedView>
  );
});

export default function StatsScreen() {
  const totalWater = useTotalWater();
  const dailyGoal = useDailyGoal();
  const entries = useTodayEntries();
  const progress = useWaterProgress();

  const averageIntake = entries.length > 0 ? Math.round(totalWater / entries.length) : 0;
  const percentComplete = Math.round(progress * 100);
  const glassesCount = Math.round(totalWater / 250); // Assuming 250ml per glass

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <View style={styles.header}>
          <ThemedText type="subtitle" style={styles.title}>
            Statistics
          </ThemedText>
        </View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          contentInsetAdjustmentBehavior="automatic"
        >
          <View style={styles.statsSection}>
            <ThemedText style={styles.sectionTitle} themeColor="textSecondary">
              {"Today's Summary"}
            </ThemedText>
            <View style={styles.statsGrid}>
              <StatCard
                label="Total Intake"
                value={totalWater}
                unit="ml"
                color="#4A9FD4"
              />
              <StatCard
                label="Progress"
                value={percentComplete}
                unit="%"
                color={percentComplete >= 100 ? '#27AE60' : '#F39C12'}
              />
              <StatCard
                label="Glasses"
                value={glassesCount}
                unit="× 250ml"
              />
              <StatCard
                label="Log Count"
                value={entries.length}
                unit="entries"
              />
              <StatCard
                label="Average"
                value={averageIntake}
                unit="ml/entry"
              />
              <StatCard
                label="Remaining"
                value={Math.max(0, dailyGoal - totalWater)}
                unit="ml"
              />
            </View>
          </View>

          <View style={styles.tipsSection}>
            <ThemedText style={styles.sectionTitle} themeColor="textSecondary">
              Hydration Tips
            </ThemedText>

            <TipCard
              title="Start your day with water"
              description="Drink a glass of water first thing in the morning to kickstart your metabolism."
            />
            <TipCard
              title="Drink before meals"
              description="Having water 30 minutes before meals aids digestion and helps control appetite."
            />
            <TipCard
              title="Adjust for activity"
              description="Increase intake during exercise or hot weather. Add 500ml for every 30 minutes of exercise."
            />
            <TipCard
              title="Eat water-rich foods"
              description="Fruits and vegetables like cucumber, watermelon, and oranges contribute to hydration."
            />
            <TipCard
              title="Set reminders"
              description="Use phone reminders to drink water regularly throughout the day."
            />
          </View>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.three,
  },
  title: {
    fontSize: 28,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: BottomTabInset + Spacing.four,
  },
  statsSection: {
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.three,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: Spacing.three,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two,
  },
  statCard: {
    width: '48%',
    flexGrow: 1,
    minWidth: 140,
    padding: Spacing.three,
    borderRadius: 16,
    borderCurve: 'continuous',
  },
  statLabel: {
    fontSize: 12,
    fontWeight: '500',
    marginBottom: Spacing.one,
  },
  statValueContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: Spacing.one,
  },
  statValue: {
    fontSize: 28,
    fontWeight: '700',
  },
  statUnit: {
    fontSize: 14,
  },
  tipsSection: {
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.three,
    gap: Spacing.three,
  },
  tipCard: {
    flexDirection: 'row',
    padding: Spacing.three,
    borderRadius: 16,
    gap: Spacing.three,
    borderCurve: 'continuous',
  },
  tipIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#E8F4FD',
    justifyContent: 'center',
    alignItems: 'center',
  },
  tipContent: {
    flex: 1,
    gap: Spacing.one,
  },
  tipTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  tipDescription: {
    fontSize: 14,
    lineHeight: 20,
  },
  fallbackIcon: {
    fontSize: 24,
  },
});
