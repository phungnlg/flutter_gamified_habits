// XP, level, and streak constants - mirrors Flutter gamification.dart

export const GAMIFICATION = {
  // XP
  BASE_XP: 50,
  MAX_STREAK_MULTIPLIER: 2.0,
  COMBO_BONUS: 10,

  // Levels
  MAX_LEVEL: 10,

  LEVEL_NAMES: [
    'Seedling',
    'Sprout',
    'Sapling',
    'Bush',
    'Young Tree',
    'Tree',
    'Oak',
    'Ancient Oak',
    'Elder Tree',
    'World Tree',
  ] as const,

  LEVEL_ICONS: [
    'leaf',         // Seedling
    'sprout',       // Sprout
    'tree-pine',    // Sapling
    'shrub',        // Bush
    'tree',         // Young Tree
    'tree-deciduous', // Tree
    'mountain',     // Oak
    'star',         // Ancient Oak
    'sparkles',     // Elder Tree
    'globe',        // World Tree
  ] as const,

  // Streak milestones (flame grows)
  STREAK_MILESTONES: [3, 7, 14, 30, 60, 100] as const,

  // Freeze
  FREEZES_PER_WEEK: 1,
} as const;

/** Streak multiplier: starts at 1.0, +0.1 per day, capped at 2.0 */
export function streakMultiplier(streakDays: number): number {
  return Math.min(1.0 + streakDays * 0.1, GAMIFICATION.MAX_STREAK_MULTIPLIER);
}

/** Combo bonus: +10 XP per extra habit completed today (first is free) */
export function comboBonusXp(habitsCompletedToday: number): number {
  return Math.max(0, (habitsCompletedToday - 1) * GAMIFICATION.COMBO_BONUS);
}

/** Total XP for a single completion */
export function calculateXp(streakDays: number, habitsCompletedToday: number): number {
  const multiplier = streakMultiplier(streakDays);
  const combo = comboBonusXp(habitsCompletedToday);
  return Math.round(GAMIFICATION.BASE_XP * multiplier) + combo;
}

/** Level threshold: 100 * n^1.8 */
export function xpForLevel(level: number): number {
  if (level <= 1) return 0;
  return Math.round(100 * Math.pow(level, 1.8));
}

export function levelFromXp(totalXp: number): number {
  for (let lvl = GAMIFICATION.MAX_LEVEL; lvl >= 1; lvl--) {
    if (totalXp >= xpForLevel(lvl)) return lvl;
  }
  return 1;
}

export function levelProgress(totalXp: number): number {
  const currentLevel = levelFromXp(totalXp);
  if (currentLevel >= GAMIFICATION.MAX_LEVEL) return 1.0;
  const currentThreshold = xpForLevel(currentLevel);
  const nextThreshold = xpForLevel(currentLevel + 1);
  return (totalXp - currentThreshold) / (nextThreshold - currentThreshold);
}
