import { memo, useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedProps,
  withTiming,
  Easing,
  useDerivedValue,
  interpolateColor,
} from 'react-native-reanimated';
import Svg, { Circle } from 'react-native-svg';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTotalWater, useDailyGoal, useWaterProgress } from '@/store/water-store';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

const SIZE = 220;
const STROKE_WIDTH = 12;
const RADIUS = (SIZE - STROKE_WIDTH) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

type WaterProgressProps = {
  size?: number;
};

export const WaterProgress = memo(function WaterProgress({ size = SIZE }: WaterProgressProps) {
  const totalWater = useTotalWater();
  const dailyGoal = useDailyGoal();
  const progress = useWaterProgress();

  const animatedProgress = useSharedValue(0);

  useEffect(() => {
    animatedProgress.set(
      withTiming(progress, {
        duration: 800,
        easing: Easing.bezier(0.25, 0.1, 0.25, 1),
      })
    );
  }, [progress, animatedProgress]);

  const strokeDashoffset = useDerivedValue(() => {
    return CIRCUMFERENCE * (1 - animatedProgress.get());
  });

  const strokeColor = useDerivedValue(() => {
    return interpolateColor(
      animatedProgress.get(),
      [0, 0.5, 1],
      ['#5BB5E8', '#4A9FD4', '#2E86C1']
    );
  });

  const animatedCircleProps = useAnimatedProps(() => ({
    strokeDashoffset: strokeDashoffset.get(),
    stroke: strokeColor.get(),
  }));

  const center = size / 2;
  const radius = (size - STROKE_WIDTH) / 2;
  const circumference = 2 * Math.PI * radius;

  const remainingMl = Math.max(0, dailyGoal - totalWater);
  const percentComplete = Math.round(progress * 100);

  return (
    <View style={styles.container}>
      <View style={[styles.progressContainer, { width: size, height: size }]}>
        <Svg width={size} height={size} style={styles.svg}>
          {/* Background circle */}
          <Circle
            cx={center}
            cy={center}
            r={radius}
            stroke="#E8F4FD"
            strokeWidth={STROKE_WIDTH}
            fill="transparent"
          />
          {/* Progress circle */}
          <AnimatedCircle
            cx={center}
            cy={center}
            r={radius}
            strokeWidth={STROKE_WIDTH}
            fill="transparent"
            strokeLinecap="round"
            strokeDasharray={circumference}
            animatedProps={animatedCircleProps}
            transform={`rotate(-90 ${center} ${center})`}
          />
        </Svg>

        <View style={styles.textContainer}>
          <ThemedText style={styles.amountText}>{totalWater}</ThemedText>
          <ThemedText style={styles.unitText}>ml</ThemedText>
          <ThemedText style={styles.percentText} themeColor="textSecondary">
            {percentComplete}% of daily goal
          </ThemedText>
        </View>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <ThemedText style={styles.statValue}>{dailyGoal}</ThemedText>
          <ThemedText style={styles.statLabel} themeColor="textSecondary">
            Goal (ml)
          </ThemedText>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <ThemedText style={styles.statValue}>{remainingMl}</ThemedText>
          <ThemedText style={styles.statLabel} themeColor="textSecondary">
            Remaining
          </ThemedText>
        </View>
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: Spacing.four,
  },
  progressContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  svg: {
    position: 'absolute',
  },
  textContainer: {
    alignItems: 'center',
  },
  amountText: {
    fontSize: 48,
    fontWeight: '700',
    color: '#2E86C1',
  },
  unitText: {
    fontSize: 18,
    fontWeight: '500',
    color: '#5BB5E8',
    marginTop: -4,
  },
  percentText: {
    fontSize: 14,
    marginTop: Spacing.two,
  },
  statsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.four,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: '600',
  },
  statLabel: {
    fontSize: 12,
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 32,
    backgroundColor: '#E0E1E6',
  },
});
