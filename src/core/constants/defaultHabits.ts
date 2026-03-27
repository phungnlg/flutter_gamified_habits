export interface DefaultHabit {
  name: string;
  icon: string; // emoji
  color: string; // hex
}

export const DEFAULT_HABITS: DefaultHabit[] = [
  { name: 'Exercise', icon: '\uD83C\uDFCB\uFE0F', color: '#EF5350' },
  { name: 'Read', icon: '\uD83D\uDCDA', color: '#42A5F5' },
  { name: 'Meditate', icon: '\uD83E\uDDD8', color: '#66BB6A' },
  { name: 'Code', icon: '\uD83D\uDCBB', color: '#AB47BC' },
  { name: 'Journal', icon: '\u270D\uFE0F', color: '#FFCA28' },
];
