import { memo, useCallback } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
  interpolate,
  runOnJS,
} from 'react-native-reanimated';
import { SymbolView } from 'expo-symbols';

import { useWaterStore } from '@/store/water-store';
import { Spacing } from '@/constants/theme';

type AddWaterButtonProps = {
  amount: number;
  label?: string;
};

export const AddWaterButton = memo(function AddWaterButton({
  amount,
  label,
}: AddWaterButtonProps) {
  const addWater = useWaterStore((state) => state.addWater);
  const pressed = useSharedValue(0);

  const handlePress = useCallback(() => {
    addWater(amount);
  }, [addWater, amount]);

  const tap = Gesture.Tap()
    .onBegin(() => {
      pressed.set(withTiming(1, { duration: 100 }));
    })
    .onFinalize(() => {
      pressed.set(withSpring(0, { damping: 15, stiffness: 300 }));
    })
    .onEnd(() => {
      runOnJS(handlePress)();
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: interpolate(pressed.get(), [0, 1], [1, 0.92]) }],
    opacity: interpolate(pressed.get(), [0, 1], [1, 0.85]),
  }));

  const displayLabel = label ?? `${amount}ml`;

  return (
    <GestureDetector gesture={tap}>
      <Animated.View style={[styles.button, animatedStyle]}>
        <View style={styles.iconContainer}>
          <SymbolView
            name="drop.fill"
            size={24}
            tintColor="#FFFFFF"
            weight="medium"
            fallback={<Text style={styles.fallbackIcon}>+</Text>}
          />
        </View>
        <Text style={styles.label}>{displayLabel}</Text>
      </Animated.View>
    </GestureDetector>
  );
});

type QuickAddButtonsProps = {
  amounts?: number[];
};

export const QuickAddButtons = memo(function QuickAddButtons({
  amounts = [150, 250, 350, 500],
}: QuickAddButtonsProps) {
  return (
    <View style={styles.container}>
      {amounts.map((amount) => (
        <AddWaterButton key={amount} amount={amount} />
      ))}
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: Spacing.three,
  },
  button: {
    backgroundColor: '#4A9FD4',
    paddingVertical: Spacing.three,
    paddingHorizontal: Spacing.four,
    borderRadius: 16,
    alignItems: 'center',
    minWidth: 80,
    borderCurve: 'continuous',
    boxShadow: '0 4px 12px rgba(74, 159, 212, 0.3)',
  },
  iconContainer: {
    marginBottom: Spacing.one,
  },
  fallbackIcon: {
    fontSize: 24,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
