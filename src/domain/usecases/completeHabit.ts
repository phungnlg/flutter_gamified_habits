import { v4 as uuidv4 } from 'uuid';
import { BadgeId } from '../../core/constants/badgeDefinitions';
import { HabitRepository } from '../../data/repositories/habitRepository';
import { ProfileRepository } from '../../data/repositories/profileRepository';
import { BadgeService } from '../services/badgeService';
import { LevelResult, LevelService } from '../services/levelService';
import { StreakService } from '../services/streakService';
import { XpService } from '../services/xpService';

export interface CompletionResult {
  xpEarned: number;
  totalXp: number;
  streak: number;
  isStreakMilestone: boolean;
  streakMilestone: number | null;
  levelResult: LevelResult;
  newBadges: BadgeId[];
}

export class CompleteHabitUseCase {
  constructor(
    private habitRepo: HabitRepository,
    private profileRepo: ProfileRepository,
    private xpService: XpService,
    private streakService: StreakService,
    private levelService: LevelService,
    private badgeService: BadgeService
  ) {}

  async execute(habitId: string): Promise<CompletionResult> {
    const now = new Date();
    let profile = this.profileRepo.getProfile();
    const habits = this.habitRepo.getAllHabits();
    const allCompletions = this.habitRepo.getAllCompletions();

    // Calculate today's completions for combo bonus
    const todayCompletions = allCompletions.filter((c) => {
      const d = new Date(c.completedAt);
      return (
        d.getFullYear() === now.getFullYear() &&
        d.getMonth() === now.getMonth() &&
        d.getDate() === now.getDate()
      );
    });
    const habitsCompletedToday =
      new Set(todayCompletions.map((c) => c.habitId)).size + 1;

    // Update streak
    const streakResult = this.streakService.updateStreak(profile, now);

    // Calculate XP
    const xpEarned = this.xpService.calculateXp(
      streakResult.newStreak,
      habitsCompletedToday
    );

    const previousLevel = this.levelService.calculateLevel(profile.totalXp).level;
    const newTotalXp = profile.totalXp + xpEarned;

    // Save completion
    await this.habitRepo.addCompletion({
      id: uuidv4(),
      habitId,
      completedAt: now.toISOString(),
      xpEarned,
    });

    // Update profile
    profile = {
      ...profile,
      totalXp: newTotalXp,
      currentStreak: streakResult.newStreak,
      longestStreak: streakResult.longestStreak,
      totalCompletions: profile.totalCompletions + 1,
      lastCompletionDate: now.toISOString(),
    };

    // Check badges
    const updatedCompletions = this.habitRepo.getAllCompletions();
    const newBadges = this.badgeService.checkNewBadges({
      profile,
      habits,
      allCompletions: updatedCompletions,
      now,
    });

    if (newBadges.length > 0) {
      profile = {
        ...profile,
        unlockedBadgeIds: [...profile.unlockedBadgeIds, ...newBadges],
      };
    }

    await this.profileRepo.saveProfile(profile);

    const levelResult = this.levelService.calculateLevel(
      newTotalXp,
      previousLevel
    );

    return {
      xpEarned,
      totalXp: newTotalXp,
      streak: streakResult.newStreak,
      isStreakMilestone: streakResult.isMilestone,
      streakMilestone: streakResult.milestoneReached,
      levelResult,
      newBadges,
    };
  }
}
