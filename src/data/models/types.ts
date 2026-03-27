// TypeScript interfaces replacing Freezed models

export interface Habit {
  id: string;
  name: string;
  icon: string;       // emoji string (replaces iconCodePoint)
  color: string;      // hex color (replaces colorValue)
  order: number;
  isActive: boolean;
  createdAt: string;   // ISO date string
}

export interface Completion {
  id: string;
  habitId: string;
  completedAt: string; // ISO date string
  xpEarned: number;
}

export interface UserProfile {
  totalXp: number;
  currentStreak: number;
  longestStreak: number;
  totalCompletions: number;
  lastCompletionDate: string | null; // ISO date string
  unlockedBadgeIds: string[];
  freezesUsedThisWeek: number;
  lastFreezeReset: string | null;    // ISO date string
}

export const DEFAULT_PROFILE: UserProfile = {
  totalXp: 0,
  currentStreak: 0,
  longestStreak: 0,
  totalCompletions: 0,
  lastCompletionDate: null,
  unlockedBadgeIds: [],
  freezesUsedThisWeek: 0,
  lastFreezeReset: null,
};
