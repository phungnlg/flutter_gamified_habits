import { GAMIFICATION } from '../../core/constants/gamification';
import { UserProfile } from '../../data/models/types';

export interface StreakResult {
  newStreak: number;
  longestStreak: number;
  isMilestone: boolean;
  milestoneReached: number | null;
}

export class StreakService {
  updateStreak(profile: UserProfile, now: Date): StreakResult {
    const lastDate = profile.lastCompletionDate
      ? new Date(profile.lastCompletionDate)
      : null;
    let newStreak: number;

    if (!lastDate) {
      newStreak = 1;
    } else {
      const lastDay = new Date(
        lastDate.getFullYear(),
        lastDate.getMonth(),
        lastDate.getDate()
      );
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const diff = Math.round(
        (today.getTime() - lastDay.getTime()) / (1000 * 60 * 60 * 24)
      );

      if (diff === 0) {
        // Same day, no streak change
        newStreak = profile.currentStreak;
      } else if (diff === 1) {
        // Consecutive day
        newStreak = profile.currentStreak + 1;
      } else {
        // Streak broken
        newStreak = 1;
      }
    }

    const longestStreak = Math.max(newStreak, profile.longestStreak);

    let milestoneReached: number | null = null;
    for (const milestone of GAMIFICATION.STREAK_MILESTONES) {
      if (newStreak === milestone) {
        milestoneReached = milestone;
        break;
      }
    }

    return {
      newStreak,
      longestStreak,
      isMilestone: milestoneReached !== null,
      milestoneReached,
    };
  }

  canFreeze(profile: UserProfile): boolean {
    const now = new Date();
    const resetDate = profile.lastFreezeReset
      ? new Date(profile.lastFreezeReset)
      : null;

    if (!resetDate) return true;

    // Reset weekly
    const dayOfWeek = now.getDay() === 0 ? 7 : now.getDay();
    const weekStart = new Date(now);
    weekStart.setDate(now.getDate() - (dayOfWeek - 1));
    weekStart.setHours(0, 0, 0, 0);

    const resetDay = new Date(
      resetDate.getFullYear(),
      resetDate.getMonth(),
      resetDate.getDate()
    );

    if (resetDay < weekStart) return true;

    return profile.freezesUsedThisWeek < GAMIFICATION.FREEZES_PER_WEEK;
  }

  flameSizeLevel(streak: number): number {
    if (streak >= 30) return 4;
    if (streak >= 14) return 3;
    if (streak >= 7) return 2;
    if (streak >= 3) return 1;
    return 0;
  }
}
