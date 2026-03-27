import { calculateXp, streakMultiplier, comboBonusXp } from '../../core/constants/gamification';

export class XpService {
  calculateXp(streakDays: number, habitsCompletedToday: number): number {
    return calculateXp(streakDays, habitsCompletedToday);
  }

  streakMultiplier(streakDays: number): number {
    return streakMultiplier(streakDays);
  }

  comboBonus(habitsCompletedToday: number): number {
    return comboBonusXp(habitsCompletedToday);
  }
}
