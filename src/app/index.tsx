import { useState, useCallback } from 'react';
import { StyleSheet, View, Pressable, ScrollView, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SymbolView } from 'expo-symbols';

import { WaterProgress } from '@/components/water-progress';
import { QuickAddButtons } from '@/components/add-water-button';
import { WaterHistory } from '@/components/water-history';
import { SettingsModal } from '@/components/settings-modal';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, Spacing } from '@/constants/theme';

export default function HomeScreen() {
  const [settingsVisible, setSettingsVisible] = useState(false);

  const openSettings = useCallback(() => {
    setSettingsVisible(true);
  }, []);

  const closeSettings = useCallback(() => {
    setSettingsVisible(false);
  }, []);

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <View style={styles.header}>
          <ThemedText type="subtitle" style={styles.title}>
            Water Tracker
          </ThemedText>
          <Pressable onPress={openSettings} style={styles.settingsButton} hitSlop={12}>
            <SymbolView
              name="gearshape.fill"
              size={24}
              tintColor="#60646C"
              weight="medium"
              fallback={<Text style={styles.settingsIcon}>⚙</Text>}
            />
          </Pressable>
        </View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          contentInsetAdjustmentBehavior="automatic"
        >
          <View style={styles.progressSection}>
            <WaterProgress />
          </View>

          <View style={styles.buttonsSection}>
            <ThemedText style={styles.sectionLabel} themeColor="textSecondary">
              Quick Add
            </ThemedText>
            <QuickAddButtons amounts={[150, 250, 350, 500]} />
          </View>

          <View style={styles.historySection}>
            <WaterHistory />
          </View>
        </ScrollView>
      </SafeAreaView>

      <SettingsModal visible={settingsVisible} onClose={closeSettings} />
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.three,
  },
  title: {
    fontSize: 28,
  },
  settingsButton: {
    padding: Spacing.one,
  },
  settingsIcon: {
    fontSize: 24,
    color: '#60646C',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: BottomTabInset + Spacing.four,
  },
  progressSection: {
    paddingVertical: Spacing.four,
    alignItems: 'center',
  },
  buttonsSection: {
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.three,
    gap: Spacing.three,
  },
  sectionLabel: {
    fontSize: 14,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    textAlign: 'center',
  },
  historySection: {
    flex: 1,
    minHeight: 200,
    paddingTop: Spacing.three,
  },
});
