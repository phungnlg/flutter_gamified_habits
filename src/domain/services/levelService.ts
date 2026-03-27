import {
  GAMIFICATION,
  levelFromXp,
  levelProgress,
  xpForLevel,
} from '../../core/constants/gamification';

export interface LevelResult {
  level: number;
  levelName: string;
  icon: string;
  progress: number;
  didLevelUp: boolean;
  xpToNext: number;
}

export class LevelService {
  calculateLevel(totalXp: number, previousLevel?: number): LevelResult {
    const level = levelFromXp(totalXp);
    const progress = levelProgress(totalXp);
    const didLevelUp =
      previousLevel !== undefined && previousLevel !== null && level > previousLevel;

    let xpToNext: number;
    if (level >= GAMIFICATION.MAX_LEVEL) {
      xpToNext = 0;
    } else {
      xpToNext = xpForLevel(level + 1) - totalXp;
    }

    return {
      level,
      levelName: GAMIFICATION.LEVEL_NAMES[level - 1],
      icon: GAMIFICATION.LEVEL_ICONS[level - 1],
      progress,
      didLevelUp,
      xpToNext,
    };
  }
}
