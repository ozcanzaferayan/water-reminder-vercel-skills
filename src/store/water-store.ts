import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export type WaterEntry = {
  id: string;
  amount: number;
  timestamp: number;
};

type WaterState = {
  dailyGoal: number;
  entries: WaterEntry[];
  lastResetDate: string;
};

type WaterActions = {
  addWater: (amount: number) => void;
  removeEntry: (id: string) => void;
  setDailyGoal: (goal: number) => void;
  resetDaily: () => void;
};

const getTodayDateString = () => new Date().toISOString().split('T')[0];

const generateId = () => `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

export const useWaterStore = create<WaterState & WaterActions>()(
  persist(
    (set, get) => ({
      dailyGoal: 2000, // 2000ml = 2L default
      entries: [],
      lastResetDate: getTodayDateString(),

      addWater: (amount: number) => {
        const today = getTodayDateString();
        const state = get();

        // Reset if it's a new day
        if (state.lastResetDate !== today) {
          set({
            entries: [],
            lastResetDate: today,
          });
        }

        const newEntry: WaterEntry = {
          id: generateId(),
          amount,
          timestamp: Date.now(),
        };

        set((state) => ({
          entries: [newEntry, ...state.entries],
        }));
      },

      removeEntry: (id: string) => {
        set((state) => ({
          entries: state.entries.filter((entry) => entry.id !== id),
        }));
      },

      setDailyGoal: (goal: number) => {
        set({ dailyGoal: goal });
      },

      resetDaily: () => {
        set({
          entries: [],
          lastResetDate: getTodayDateString(),
        });
      },
    }),
    {
      name: 'water-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

// Selector for total water consumed today
export const useTotalWater = () =>
  useWaterStore((state) => {
    const today = getTodayDateString();
    if (state.lastResetDate !== today) {
      return 0;
    }
    return state.entries.reduce((sum, entry) => sum + entry.amount, 0);
  });

// Selector for progress percentage
export const useWaterProgress = () =>
  useWaterStore((state) => {
    const today = getTodayDateString();
    if (state.lastResetDate !== today) {
      return 0;
    }
    const total = state.entries.reduce((sum, entry) => sum + entry.amount, 0);
    return Math.min(total / state.dailyGoal, 1);
  });

// Selector for daily goal
export const useDailyGoal = () => useWaterStore((state) => state.dailyGoal);

// Selector for today's entries
export const useTodayEntries = () =>
  useWaterStore((state) => {
    const today = getTodayDateString();
    if (state.lastResetDate !== today) {
      return [];
    }
    return state.entries;
  });
