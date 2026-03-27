export const AppColors = {
  // Primary palette
  primary: '#6C63FF',
  primaryLight: '#9D97FF',
  primaryDark: '#4A42E8',

  // Accent
  accent: '#FF6584',
  success: '#4CAF50',
  warning: '#FFB74D',
  error: '#EF5350',

  // Streak flame
  streakOrange: '#FF9800',
  streakRed: '#F44336',

  // XP
  xpGold: '#FFD700',
  xpRing: '#6C63FF',

  // Light theme
  lightBg: '#F8F9FA',
  lightSurface: '#FFFFFF',
  lightText: '#1A1A2E',
  lightSubtext: '#6B7280',

  // Dark theme
  darkBg: '#0F0F23',
  darkSurface: '#1A1A2E',
  darkText: '#F8F9FA',
  darkSubtext: '#9CA3AF',
} as const;

export interface Theme {
  isDark: boolean;
  bg: string;
  surface: string;
  text: string;
  subtext: string;
  primary: string;
  primaryLight: string;
  cardBg: string;
  cardBorder: string;
}

export const lightTheme: Theme = {
  isDark: false,
  bg: AppColors.lightBg,
  surface: AppColors.lightSurface,
  text: AppColors.lightText,
  subtext: AppColors.lightSubtext,
  primary: AppColors.primary,
  primaryLight: AppColors.primaryLight,
  cardBg: '#FFFFFF',
  cardBorder: 'rgba(0,0,0,0.06)',
};

export const darkTheme: Theme = {
  isDark: true,
  bg: AppColors.darkBg,
  surface: AppColors.darkSurface,
  text: AppColors.darkText,
  subtext: AppColors.darkSubtext,
  primary: AppColors.primary,
  primaryLight: AppColors.primaryLight,
  cardBg: 'rgba(255,255,255,0.05)',
  cardBorder: 'rgba(255,255,255,0.08)',
};
