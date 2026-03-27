import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Rect } from 'react-native-svg';
import { AppColors } from '../../core/theme/appTheme';
import { Completion } from '../../data/models/types';
import { useAppStore } from '../store';

interface CompletionCalendarProps {
  completions: Completion[];
  weeksToShow?: number;
}

export function CompletionCalendar({
  completions,
  weeksToShow = 12,
}: CompletionCalendarProps) {
  const isDark = useAppStore((s) => s.isDarkMode);

  const cellSize = 10;
  const gap = 3;
  const total = cellSize + gap;
  const width = weeksToShow * total;
  const height = 7 * total;

  // Count completions per day
  const counts: Record<string, number> = {};
  for (const c of completions) {
    const d = new Date(c.completedAt);
    const key = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
    counts[key] = (counts[key] || 0) + 1;
  }

  const today = new Date();
  const startDate = new Date(
    today.getTime() - (weeksToShow * 7 - 1) * 24 * 60 * 60 * 1000
  );

  const cells: React.ReactNode[] = [];
  for (let i = 0; i < weeksToShow * 7; i++) {
    const date = new Date(startDate.getTime() + i * 24 * 60 * 60 * 1000);
    if (date > today) break;

    const week = Math.floor(i / 7);
    const day = i % 7;
    const key = `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
    const count = counts[key] || 0;
    const color = colorForCount(count, isDark);

    cells.push(
      <Rect
        key={i}
        x={week * total}
        y={day * total}
        width={cellSize}
        height={cellSize}
        rx={2}
        ry={2}
        fill={color}
      />
    );
  }

  return (
    <View style={styles.container}>
      <Svg width={width} height={height}>
        {cells}
      </Svg>
    </View>
  );
}

function colorForCount(count: number, isDark: boolean): string {
  if (count === 0) {
    return isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.06)';
  }
  if (count === 1) return `${AppColors.primary}4D`; // 30%
  if (count === 2) return `${AppColors.primary}80`; // 50%
  if (count <= 4) return `${AppColors.primary}B3`; // 70%
  return AppColors.primary;
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: 8,
  },
});
