import { BadgeId } from '../../core/constants/badgeDefinitions';
import { levelFromXp } from '../../core/constants/gamification';
import { Completion, Habit, UserProfile } from '../../data/models/types';

export class BadgeService {
  checkNewBadges(params: {
    profile: UserProfile;
    habits: Habit[];
    allCompletions: Completion[];
    now: Date;
  }): BadgeId[] {
    const { profile, habits, allCompletions, now } = params;
    const newBadges: BadgeId[] = [];
    const unlocked = new Set(profile.unlockedBadgeIds);

    // First Step: Complete your first habit
    if (!unlocked.has('firstStep') && profile.totalCompletions >= 1) {
      newBadges.push('firstStep');
    }

    // Helpers for today's completions
    const todayCompletions = allCompletions.filter((c) => {
      const d = new Date(c.completedAt);
      return (
        d.getFullYear() === now.getFullYear() &&
        d.getMonth() === now.getMonth() &&
        d.getDate() === now.getDate()
      );
    });
    const uniqueHabitsToday = new Set(todayCompletions.map((c) => c.habitId));
    const activeHabits = habits.filter((h) => h.isActive).length;

    // Hat Trick: 3 habits in one day
    if (!unlocked.has('hatTrick') && uniqueHabitsToday.size >= 3) {
      newBadges.push('hatTrick');
    }

    // Perfect Day: all habits in one day
    if (
      !unlocked.has('perfectDay') &&
      activeHabits > 0 &&
      uniqueHabitsToday.size >= activeHabits
    ) {
      newBadges.push('perfectDay');
    }

    // On Fire: 7-day streak
    if (!unlocked.has('onFire') && profile.currentStreak >= 7) {
      newBadges.push('onFire');
    }

    // Week Warrior: all habits every day for a week (simplified)
    if (
      !unlocked.has('weekWarrior') &&
      profile.currentStreak >= 7 &&
      activeHabits > 0 &&
      uniqueHabitsToday.size >= activeHabits
    ) {
      newBadges.push('weekWarrior');
    }

    // Fortnight: 14-day streak
    if (!unlocked.has('fortnight') && profile.currentStreak >= 14) {
      newBadges.push('fortnight');
    }

    // Monthly Master: 30-day streak
    if (!unlocked.has('monthlyMaster') && profile.currentStreak >= 30) {
      newBadges.push('monthlyMaster');
    }

    // Centurion: 100 total completions
    if (!unlocked.has('centurion') && profile.totalCompletions >= 100) {
      newBadges.push('centurion');
    }

    // Early Bird: complete before 8 AM
    if (!unlocked.has('earlyBird') && now.getHours() < 8) {
      newBadges.push('earlyBird');
    }

    // Night Owl: complete after 10 PM
    if (!unlocked.has('nightOwl') && now.getHours() >= 22) {
      newBadges.push('nightOwl');
    }

    // Diversified: 5+ active habits
    if (!unlocked.has('diversified') && activeHabits >= 5) {
      newBadges.push('diversified');
    }

    // Level Five: reach level 5
    if (!unlocked.has('levelFive')) {
      const level = levelFromXp(profile.totalXp);
      if (level >= 5) {
        newBadges.push('levelFive');
      }
    }

    return newBadges;
  }
}
