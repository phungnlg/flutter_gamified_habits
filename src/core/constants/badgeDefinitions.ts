export type BadgeId =
  | 'firstStep'
  | 'hatTrick'
  | 'perfectDay'
  | 'onFire'
  | 'weekWarrior'
  | 'fortnight'
  | 'monthlyMaster'
  | 'centurion'
  | 'earlyBird'
  | 'nightOwl'
  | 'diversified'
  | 'levelFive';

export interface BadgeDefinition {
  id: BadgeId;
  name: string;
  description: string;
  icon: string; // Emoji icon for RN
  color: string; // hex color
}

export const BADGE_DEFINITIONS: BadgeDefinition[] = [
  {
    id: 'firstStep',
    name: 'First Step',
    description: 'Complete your first habit',
    icon: '\u2B50',
    color: '#FFD700',
  },
  {
    id: 'hatTrick',
    name: 'Hat Trick',
    description: 'Complete 3 habits in one day',
    icon: '3\uFE0F\u20E3',
    color: '#4CAF50',
  },
  {
    id: 'perfectDay',
    name: 'Perfect Day',
    description: 'Complete all habits in one day',
    icon: '\u2600\uFE0F',
    color: '#FF9800',
  },
  {
    id: 'onFire',
    name: 'On Fire',
    description: 'Reach a 7-day streak',
    icon: '\uD83D\uDD25',
    color: '#F44336',
  },
  {
    id: 'weekWarrior',
    name: 'Week Warrior',
    description: 'Complete all habits every day for a week',
    icon: '\uD83D\uDEE1\uFE0F',
    color: '#2196F3',
  },
  {
    id: 'fortnight',
    name: 'Fortnight',
    description: 'Maintain a 14-day streak',
    icon: '\uD83D\uDCC5',
    color: '#9C27B0',
  },
  {
    id: 'monthlyMaster',
    name: 'Monthly Master',
    description: 'Maintain a 30-day streak',
    icon: '\uD83C\uDFC6',
    color: '#E91E63',
  },
  {
    id: 'centurion',
    name: 'Centurion',
    description: 'Complete 100 total habits',
    icon: '\uD83C\uDF96\uFE0F',
    color: '#795548',
  },
  {
    id: 'earlyBird',
    name: 'Early Bird',
    description: 'Complete a habit before 8 AM',
    icon: '\uD83C\uDF05',
    color: '#FF5722',
  },
  {
    id: 'nightOwl',
    name: 'Night Owl',
    description: 'Complete a habit after 10 PM',
    icon: '\uD83C\uDF19',
    color: '#3F51B5',
  },
  {
    id: 'diversified',
    name: 'Diversified',
    description: 'Have 5 or more active habits',
    icon: '\uD83D\uDCCA',
    color: '#00BCD4',
  },
  {
    id: 'levelFive',
    name: 'Level Five',
    description: 'Reach level 5',
    icon: '\uD83D\uDCC8',
    color: '#8BC34A',
  },
];

export function getBadgeById(id: BadgeId): BadgeDefinition {
  return BADGE_DEFINITIONS.find((b) => b.id === id)!;
}
