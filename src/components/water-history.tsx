import { memo, useCallback } from 'react';
import { StyleSheet, View, Pressable, Text } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { SymbolView } from 'expo-symbols';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useTodayEntries, useWaterStore, type WaterEntry } from '@/store/water-store';

// Hoist time formatter to module scope for performance
const timeFormatter = new Intl.DateTimeFormat('en-US', {
  hour: 'numeric',
  minute: '2-digit',
  hour12: true,
});

type WaterHistoryItemProps = {
  id: string;
  amount: number;
  timestamp: number;
};

const WaterHistoryItem = memo(function WaterHistoryItem({
  id,
  amount,
  timestamp,
}: WaterHistoryItemProps) {
  const removeEntry = useWaterStore((state) => state.removeEntry);

  const handleRemove = useCallback(() => {
    removeEntry(id);
  }, [removeEntry, id]);

  const formattedTime = timeFormatter.format(new Date(timestamp));

  return (
    <ThemedView type="backgroundElement" style={styles.item}>
      <View style={styles.itemLeft}>
        <View style={styles.iconWrapper}>
          <SymbolView
            name="drop.fill"
            size={18}
            tintColor="#4A9FD4"
            weight="medium"
            fallback={<Text style={styles.fallbackIcon}>💧</Text>}
          />
        </View>
        <View>
          <ThemedText style={styles.amount}>{amount} ml</ThemedText>
          <ThemedText style={styles.time} themeColor="textSecondary">
            {formattedTime}
          </ThemedText>
        </View>
      </View>
      <Pressable onPress={handleRemove} style={styles.removeButton} hitSlop={12}>
        <SymbolView
          name="xmark.circle.fill"
          size={22}
          tintColor="#B0B4BA"
          weight="medium"
          fallback={<Text style={styles.removeIcon}>×</Text>}
        />
      </Pressable>
    </ThemedView>
  );
});

const renderItem = ({ item }: { item: WaterEntry }) => (
  <WaterHistoryItem id={item.id} amount={item.amount} timestamp={item.timestamp} />
);

const keyExtractor = (item: WaterEntry) => item.id;

const ListEmptyComponent = memo(function ListEmptyComponent() {
  return (
    <View style={styles.emptyContainer}>
      <SymbolView
        name="drop"
        size={48}
        tintColor="#B0B4BA"
        weight="light"
        fallback={<Text style={styles.emptyIcon}>💧</Text>}
      />
      <ThemedText style={styles.emptyText} themeColor="textSecondary">
        No water logged yet today
      </ThemedText>
      <ThemedText style={styles.emptySubtext} themeColor="textSecondary">
        Tap the buttons above to start tracking
      </ThemedText>
    </View>
  );
});

const ListHeaderComponent = memo(function ListHeaderComponent() {
  return (
    <ThemedText style={styles.sectionTitle} themeColor="textSecondary">
      {"Today's Log"}
    </ThemedText>
  );
});

export const WaterHistory = memo(function WaterHistory() {
  const entries = useTodayEntries();

  return (
    <View style={styles.container}>
      <FlashList
        data={entries}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        ListHeaderComponent={ListHeaderComponent}
        ListEmptyComponent={ListEmptyComponent}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
  },
  listContent: {
    paddingHorizontal: Spacing.three,
    paddingBottom: Spacing.four,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: Spacing.three,
    marginTop: Spacing.two,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Spacing.three,
    borderRadius: 12,
    marginBottom: Spacing.two,
    borderCurve: 'continuous',
  },
  itemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  iconWrapper: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#E8F4FD',
    justifyContent: 'center',
    alignItems: 'center',
  },
  amount: {
    fontSize: 16,
    fontWeight: '600',
  },
  time: {
    fontSize: 13,
    marginTop: 2,
  },
  removeButton: {
    padding: Spacing.one,
  },
  removeIcon: {
    fontSize: 22,
    color: '#B0B4BA',
  },
  fallbackIcon: {
    fontSize: 18,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: Spacing.five,
    gap: Spacing.two,
  },
  emptyIcon: {
    fontSize: 48,
    opacity: 0.5,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '500',
    marginTop: Spacing.two,
  },
  emptySubtext: {
    fontSize: 14,
    textAlign: 'center',
  },
});
