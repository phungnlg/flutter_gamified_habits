import { create } from 'zustand';
import { v4 as uuidv4 } from 'uuid';
import { Habit, Completion, UserProfile, DEFAULT_PROFILE } from '../data/models/types';
import { HabitRepository } from '../data/repositories/habitRepository';
import { ProfileRepository } from '../data/repositories/profileRepository';
import { XpService } from '../domain/services/xpService';
import { StreakService } from '../domain/services/streakService';
import { LevelService, LevelResult } from '../domain/services/levelService';
import { BadgeService } from '../domain/services/badgeService';
import { CompleteHabitUseCase, CompletionResult } from '../domain/usecases/completeHabit';
import { DEFAULT_HABITS } from '../core/constants/defaultHabits';

// Singleton instances
const habitRepo = new HabitRepository();
const profileRepo = new ProfileRepository();
const xpService = new XpService();
const streakService = new StreakService();
const levelService = new LevelService();
const badgeService = new BadgeService();
const completeHabitUseCase = new CompleteHabitUseCase(
  habitRepo,
  profileRepo,
  xpService,
  streakService,
  levelService,
  badgeService
);

export { levelService, streakService };

interface AppState {
  // Data
  habits: Habit[];
  completions: Completion[];
  profile: UserProfile;
  isDarkMode: boolean;
  isInitialized: boolean;

  // Actions
  initialize: () => Promise<void>;
  toggleTheme: () => void;
  addHabit: (habit: Habit) => Promise<void>;
  reorderHabits: (habits: Habit[]) => Promise<void>;
  completeHabit: (habitId: string) => Promise<CompletionResult>;
  refresh: () => void;

  // Derived
  getTodayCompletedHabitIds: () => Set<string>;
  getDailyProgress: () => number;
  getLevelResult: () => LevelResult;
  getFlameLevel: () => number;
}

export const useAppStore = create<AppState>((set, get) => ({
  habits: [],
  completions: [],
  profile: DEFAULT_PROFILE,
  isDarkMode: false,
  isInitialized: false,

  initialize: async () => {
    await habitRepo.init();
    await profileRepo.init();

    // Seed default habits on first launch
    if (habitRepo.getAllHabits().length === 0) {
      const habitIds: string[] = [];
      for (let i = 0; i < DEFAULT_HABITS.length; i++) {
        const d = DEFAULT_HABITS[i];
        const id = uuidv4();
        habitIds.push(id);
        await habitRepo.saveHabit({
          id,
          name: d.name,
          icon: d.icon,
          color: d.color,
          order: i,
          isActive: true,
          createdAt: new Date(
            Date.now() - 30 * 24 * 60 * 60 * 1000
          ).toISOString(),
        });
      }

      // Seed demo completions for rich screenshots
      const now = new Date();
      for (let day = 14; day >= 0; day--) {
        const date = new Date(now.getTime() - day * 24 * 60 * 60 * 1000);
        const count = day % 3 === 0 ? 4 : day % 2 === 0 ? 3 : 2;
        for (let h = 0; h < count && h < habitIds.length; h++) {
          await habitRepo.addCompletion({
            id: uuidv4(),
            habitId: habitIds[h],
            completedAt: new Date(
              date.getFullYear(),
              date.getMonth(),
              date.getDate(),
              8 + h,
              30
            ).toISOString(),
            xpEarned: 50 + day * 3,
          });
        }
      }

      // Complete 3 habits today
      for (let h = 0; h < 3; h++) {
        await habitRepo.addCompletion({
          id: uuidv4(),
          habitId: habitIds[h],
          completedAt: now.toISOString(),
          xpEarned: 75,
        });
      }

      // Seed profile
      await profileRepo.saveProfile({
        totalXp: 2850,
        currentStreak: 15,
        longestStreak: 15,
        totalCompletions: 42,
        lastCompletionDate: now.toISOString(),
        unlockedBadgeIds: [
          'firstStep',
          'hatTrick',
          'perfectDay',
          'onFire',
          'weekWarrior',
          'fortnight',
          'diversified',
        ],
        freezesUsedThisWeek: 0,
        lastFreezeReset: null,
      });
    }

    set({
      habits: habitRepo.getAllHabits(),
      completions: habitRepo.getAllCompletions(),
      profile: profileRepo.getProfile(),
      isInitialized: true,
    });
  },

  toggleTheme: () => set((state) => ({ isDarkMode: !state.isDarkMode })),

  addHabit: async (habit: Habit) => {
    await habitRepo.saveHabit(habit);
    set({
      habits: habitRepo.getAllHabits(),
    });
  },

  reorderHabits: async (habits: Habit[]) => {
    await habitRepo.reorderHabits(habits);
    set({
      habits: habitRepo.getAllHabits(),
    });
  },

  completeHabit: async (habitId: string) => {
    const result = await completeHabitUseCase.execute(habitId);
    set({
      habits: habitRepo.getAllHabits(),
      completions: habitRepo.getAllCompletions(),
      profile: profileRepo.getProfile(),
    });
    return result;
  },

  refresh: () => {
    set({
      habits: habitRepo.getAllHabits(),
      completions: habitRepo.getAllCompletions(),
      profile: profileRepo.getProfile(),
    });
  },

  getTodayCompletedHabitIds: () => {
    const now = new Date();
    const completions = get().completions;
    const ids = new Set<string>();
    for (const c of completions) {
      const d = new Date(c.completedAt);
      if (
        d.getFullYear() === now.getFullYear() &&
        d.getMonth() === now.getMonth() &&
        d.getDate() === now.getDate()
      ) {
        ids.add(c.habitId);
      }
    }
    return ids;
  },

  getDailyProgress: () => {
    const habits = get().habits;
    const completedIds = get().getTodayCompletedHabitIds();
    const activeHabits = habits.filter((h) => h.isActive).length;
    if (activeHabits === 0) return 0;
    return completedIds.size / activeHabits;
  },

  getLevelResult: () => {
    const profile = get().profile;
    return levelService.calculateLevel(profile.totalXp);
  },

  getFlameLevel: () => {
    const profile = get().profile;
    return streakService.flameSizeLevel(profile.currentStreak);
  },
}));
