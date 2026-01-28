import { memo, useState, useCallback } from 'react';
import { StyleSheet, View, Modal, TextInput, Pressable, Text } from 'react-native';
import { SymbolView } from 'expo-symbols';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useWaterStore, useDailyGoal } from '@/store/water-store';

type SettingsModalProps = {
  visible: boolean;
  onClose: () => void;
};

const PRESET_GOALS = [1500, 2000, 2500, 3000, 3500];

export const SettingsModal = memo(function SettingsModal({
  visible,
  onClose,
}: SettingsModalProps) {
  const currentGoal = useDailyGoal();
  const setDailyGoal = useWaterStore((state) => state.setDailyGoal);
  const resetDaily = useWaterStore((state) => state.resetDaily);

  const [customGoal, setCustomGoal] = useState(currentGoal.toString());

  const handlePresetSelect = useCallback(
    (goal: number) => {
      setDailyGoal(goal);
      setCustomGoal(goal.toString());
    },
    [setDailyGoal]
  );

  const handleCustomGoalChange = useCallback((text: string) => {
    // Only allow numbers
    const numericText = text.replace(/[^0-9]/g, '');
    setCustomGoal(numericText);
  }, []);

  const handleCustomGoalSubmit = useCallback(() => {
    const goal = parseInt(customGoal, 10);
    if (goal >= 500 && goal <= 10000) {
      setDailyGoal(goal);
    } else {
      // Reset to current goal if invalid
      setCustomGoal(currentGoal.toString());
    }
  }, [customGoal, currentGoal, setDailyGoal]);

  const handleReset = useCallback(() => {
    resetDaily();
    onClose();
  }, [resetDaily, onClose]);

  return (
    <Modal
      visible={visible}
      presentationStyle="formSheet"
      animationType="slide"
      onRequestClose={onClose}
    >
      <ThemedView style={styles.container}>
        <View style={styles.header}>
          <ThemedText type="subtitle">Settings</ThemedText>
          <Pressable onPress={onClose} style={styles.closeButton} hitSlop={12}>
            <SymbolView
              name="xmark.circle.fill"
              size={28}
              tintColor="#B0B4BA"
              weight="medium"
              fallback={<Text style={styles.closeIcon}>×</Text>}
            />
          </Pressable>
        </View>

        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle} themeColor="textSecondary">
            Daily Goal
          </ThemedText>

          <View style={styles.presetContainer}>
            {PRESET_GOALS.map((goal) => (
              <Pressable
                key={goal}
                onPress={() => handlePresetSelect(goal)}
                style={[
                  styles.presetButton,
                  currentGoal === goal && styles.presetButtonActive,
                ]}
              >
                <Text
                  style={[
                    styles.presetText,
                    currentGoal === goal && styles.presetTextActive,
                  ]}
                >
                  {goal >= 1000 ? `${goal / 1000}L` : `${goal}ml`}
                </Text>
              </Pressable>
            ))}
          </View>

          <View style={styles.customInputContainer}>
            <ThemedText style={styles.customLabel}>Custom goal (ml)</ThemedText>
            <TextInput
              style={styles.input}
              value={customGoal}
              onChangeText={handleCustomGoalChange}
              onEndEditing={handleCustomGoalSubmit}
              keyboardType="number-pad"
              placeholder="Enter custom goal"
              placeholderTextColor="#B0B4BA"
              maxLength={5}
            />
          </View>
        </View>

        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle} themeColor="textSecondary">
            Actions
          </ThemedText>

          <Pressable style={styles.resetButton} onPress={handleReset}>
            <SymbolView
              name="arrow.counterclockwise"
              size={20}
              tintColor="#E74C3C"
              weight="medium"
              fallback={<Text style={styles.resetIcon}>↺</Text>}
            />
            <Text style={styles.resetText}>{"Reset Today's Progress"}</Text>
          </Pressable>
        </View>

        <View style={styles.infoSection}>
          <SymbolView
            name="info.circle"
            size={16}
            tintColor="#B0B4BA"
            weight="medium"
            fallback={<Text style={styles.infoIcon}>ℹ</Text>}
          />
          <ThemedText style={styles.infoText} themeColor="textSecondary">
            {"Recommended daily water intake is 2-3 liters for most adults. Adjust based on your activity level and climate."}
          </ThemedText>
        </View>
      </ThemedView>
    </Modal>
  );
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.four,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.five,
  },
  closeButton: {
    padding: Spacing.one,
  },
  closeIcon: {
    fontSize: 28,
    color: '#B0B4BA',
  },
  section: {
    marginBottom: Spacing.five,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: Spacing.three,
  },
  presetContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two,
  },
  presetButton: {
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.three,
    borderRadius: 12,
    backgroundColor: '#F0F0F3',
    borderWidth: 2,
    borderColor: 'transparent',
    borderCurve: 'continuous',
  },
  presetButtonActive: {
    backgroundColor: '#E8F4FD',
    borderColor: '#4A9FD4',
  },
  presetText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#60646C',
  },
  presetTextActive: {
    color: '#4A9FD4',
  },
  customInputContainer: {
    marginTop: Spacing.four,
  },
  customLabel: {
    fontSize: 14,
    marginBottom: Spacing.two,
  },
  input: {
    backgroundColor: '#F0F0F3',
    borderRadius: 12,
    padding: Spacing.three,
    fontSize: 16,
    fontWeight: '500',
    borderCurve: 'continuous',
  },
  resetButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    padding: Spacing.three,
    borderRadius: 12,
    backgroundColor: '#FDF2F2',
    borderCurve: 'continuous',
  },
  resetIcon: {
    fontSize: 20,
    color: '#E74C3C',
  },
  resetText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#E74C3C',
  },
  infoSection: {
    flexDirection: 'row',
    gap: Spacing.two,
    padding: Spacing.three,
    backgroundColor: '#F5F5F7',
    borderRadius: 12,
    borderCurve: 'continuous',
  },
  infoIcon: {
    fontSize: 16,
    color: '#B0B4BA',
  },
  infoText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 18,
  },
});
