import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { useAppStore } from '../../store';
import { CompletionCalendar } from '../../shared/CompletionCalendar';
import { Completion } from '../../../data/models/types';

export function DetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const isDark = useAppStore((s) => s.isDarkMode);
  const habits = useAppStore((s) => s.habits);
  const completions = useAppStore((s) => s.completions);

  const habit = habits.find((h) => h.id === id);
  if (!habit) {
    return (
      <View style={[styles.container, { backgroundColor: isDark ? '#0F0F23' : '#F8F9FA' }]}>
        <Text style={{ color: isDark ? '#F8F9FA' : '#1A1A2E', textAlign: 'center', marginTop: 50 }}>
          Habit not found
        </Text>
      </View>
    );
  }

  const habitCompletions = completions.filter((c) => c.habitId === id);
  const totalCompletions = habitCompletions.length;

  // Calculate current streak for this habit
  let habitStreak = 0;
  if (habitCompletions.length > 0) {
    const sorted = [...habitCompletions].sort(
      (a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime()
    );
    let checkDate = new Date();
    for (const c of sorted) {
      const cDate = new Date(c.completedAt);
      const cDay = new Date(cDate.getFullYear(), cDate.getMonth(), cDate.getDate());
      const check = new Date(checkDate.getFullYear(), checkDate.getMonth(), checkDate.getDate());
      const diffDays = Math.round((check.getTime() - cDay.getTime()) / (1000 * 60 * 60 * 24));
      if (diffDays === 0 || diffDays === 1) {
        habitStreak++;
        checkDate = cDay;
      } else if (diffDays > 1) {
        break;
      }
    }
  }

  const firstCompletion =
    habitCompletions.length > 0
      ? habitCompletions.reduce((a, b) =>
          new Date(a.completedAt) < new Date(b.completedAt) ? a : b
        )
      : null;

  const formatDate = (iso: string) => {
    const d = new Date(iso);
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${months[d.getMonth()]} ${d.getDate()}`;
  };

  const formatFullDate = (iso: string) => {
    const d = new Date(iso);
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const hours = d.getHours();
    const mins = d.getMinutes().toString().padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const h12 = hours % 12 || 12;
    return `${months[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()} - ${h12}:${mins} ${ampm}`;
  };

  return (
    <View style={[styles.container, { backgroundColor: isDark ? '#0F0F23' : '#F8F9FA' }]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Text style={[styles.backArrow, { color: isDark ? '#F8F9FA' : '#1A1A2E' }]}>
            {'\u2190'}
          </Text>
        </Pressable>
        <Text style={[styles.headerTitle, { color: isDark ? '#F8F9FA' : '#1A1A2E' }]}>
          {habit.name}
        </Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero icon */}
        <Animated.View entering={FadeIn.duration(400)} style={styles.heroContainer}>
          <View style={[styles.heroIcon, { backgroundColor: `${habit.color}26` }]}>
            <Text style={styles.heroEmoji}>{habit.icon}</Text>
          </View>
        </Animated.View>

        {/* Stats cards */}
        <Animated.View entering={FadeInDown.delay(200).duration(400)} style={styles.statsRow}>
          <StatCard
            label="Total"
            value={`${totalCompletions}`}
            icon={'\u2705'}
            color={habit.color}
            isDark={isDark}
          />
          <StatCard
            label="Streak"
            value={`${habitStreak}`}
            icon={'\uD83D\uDD25'}
            color="#FF9800"
            isDark={isDark}
          />
          <StatCard
            label="Since"
            value={firstCompletion ? formatDate(firstCompletion.completedAt) : '-'}
            icon={'\uD83D\uDCC5'}
            color="#2196F3"
            isDark={isDark}
          />
        </Animated.View>

        {/* Calendar heatmap */}
        <Animated.View entering={FadeInDown.delay(300).duration(400)}>
          <Text style={[styles.sectionTitle, { color: isDark ? '#F8F9FA' : '#1A1A2E' }]}>
            Activity
          </Text>
          <CompletionCalendar completions={habitCompletions} />
        </Animated.View>

        {/* Recent completions */}
        <Animated.View entering={FadeInDown.delay(400).duration(400)}>
          <Text
            style={[
              styles.sectionTitle,
              { color: isDark ? '#F8F9FA' : '#1A1A2E', marginTop: 24 },
            ]}
          >
            Recent Completions
          </Text>
          {[...habitCompletions]
            .reverse()
            .slice(0, 10)
            .map((c, i) => (
              <View key={c.id} style={styles.completionRow}>
                <Text style={{ color: habit.color, fontSize: 16, marginRight: 10 }}>
                  {'\u2713'}
                </Text>
                <Text style={[styles.completionDate, { color: isDark ? '#F8F9FA' : '#1A1A2E' }]}>
                  {formatFullDate(c.completedAt)}
                </Text>
                <View style={{ flex: 1 }} />
                {c.xpEarned > 0 && (
                  <Text style={styles.xpBadge}>+{c.xpEarned} XP</Text>
                )}
              </View>
            ))}
        </Animated.View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

function StatCard({
  label,
  value,
  icon,
  color,
  isDark,
}: {
  label: string;
  value: string;
  icon: string;
  color: string;
  isDark: boolean;
}) {
  return (
    <View style={[styles.statCard, { backgroundColor: `${color}1A` }]}>
      <Text style={styles.statIcon}>{icon}</Text>
      <Text style={[styles.statValue, { color: isDark ? '#F8F9FA' : '#1A1A2E' }]}>
        {value}
      </Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 8,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backArrow: {
    fontSize: 24,
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '700',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
  },
  heroContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  heroIcon: {
    width: 80,
    height: 80,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroEmoji: {
    fontSize: 40,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 32,
  },
  statCard: {
    flex: 1,
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
  },
  statIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  statValue: {
    fontSize: 20,
    fontWeight: '800',
  },
  statLabel: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
  },
  completionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  completionDate: {
    fontSize: 14,
  },
  xpBadge: {
    fontSize: 13,
    fontWeight: '600',
    color: '#FFA000',
  },
});
