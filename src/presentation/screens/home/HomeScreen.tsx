import React, { useCallback, useRef, useState } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  ScrollView,
  Modal,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import Animated, {
  FadeIn,
  FadeInDown,
  FadeInRight,
  SlideInDown,
  Layout,
} from 'react-native-reanimated';
import { AppColors } from '../../../core/theme/appTheme';
import { GAMIFICATION } from '../../../core/constants/gamification';
import { HapticService } from '../../../core/services/hapticService';
import { useAppStore } from '../../store';
import { XpProgressRing } from '../../shared/XpProgressRing';
import { StreakFlame } from '../../shared/StreakFlame';
import { ConfettiEffect, ConfettiRef, LevelUpExplosion, LevelUpExplosionRef } from '../../shared/ConfettiEffect';
import { XpToast } from '../../shared/XpToast';
import { HabitCard } from './HabitCard';

export function HomeScreen() {
  const router = useRouter();
  const isDark = useAppStore((s) => s.isDarkMode);
  const toggleTheme = useAppStore((s) => s.toggleTheme);
  const habits = useAppStore((s) => s.habits);
  const completeHabit = useAppStore((s) => s.completeHabit);
  const profile = useAppStore((s) => s.profile);
  const getLevelResult = useAppStore((s) => s.getLevelResult);
  const getFlameLevel = useAppStore((s) => s.getFlameLevel);
  const getTodayCompletedHabitIds = useAppStore((s) => s.getTodayCompletedHabitIds);
  const getDailyProgress = useAppStore((s) => s.getDailyProgress);

  const levelResult = getLevelResult();
  const flameLevel = getFlameLevel();
  const completedIds = getTodayCompletedHabitIds();
  const progress = getDailyProgress();
  const activeHabitsCount = habits.filter((h) => h.isActive).length;

  const confettiRef = useRef<ConfettiRef>(null);
  const explosionRef = useRef<LevelUpExplosionRef>(null);
  const [toast, setToast] = useState<{ xp: number; key: number } | null>(null);
  const [showLevelUp, setShowLevelUp] = useState(false);
  const [levelUpInfo, setLevelUpInfo] = useState({ name: '', level: 0, icon: '' });

  const handleComplete = useCallback(
    async (habitId: string) => {
      try {
        const result = await completeHabit(habitId);
        HapticService.success();

        // Fire confetti from center-ish
        confettiRef.current?.fire(200, 300);

        // Show XP toast
        setToast({ xp: result.xpEarned, key: Date.now() });

        // Level up dialog
        if (result.levelResult.didLevelUp) {
          setLevelUpInfo({
            name: result.levelResult.levelName,
            level: result.levelResult.level,
            icon: result.levelResult.icon,
          });
          setShowLevelUp(true);
          explosionRef.current?.fire();
        }
      } catch (e) {
        console.error('Failed to complete habit:', e);
      }
    },
    [completeHabit]
  );

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const levelIcons: Record<string, string> = {
    leaf: '\uD83C\uDF3F',
    sprout: '\uD83C\uDF31',
    'tree-pine': '\uD83C\uDF32',
    shrub: '\uD83C\uDF3E',
    tree: '\uD83C\uDF33',
    'tree-deciduous': '\uD83C\uDF34',
    mountain: '\u26F0\uFE0F',
    star: '\u2B50',
    sparkles: '\u2728',
    globe: '\uD83C\uDF0D',
  };

  return (
    <View style={[styles.container, { backgroundColor: isDark ? '#0F0F23' : '#F8F9FA' }]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Greeting + theme toggle */}
        <Animated.View entering={FadeInDown.delay(100).duration(400)} style={styles.header}>
          <View style={styles.greetingContainer}>
            <Text style={[styles.greeting, { color: '#999' }]}>{getGreeting()}</Text>
            <Text style={[styles.title, { color: isDark ? '#F8F9FA' : '#1A1A2E' }]}>
              Today's Habits
            </Text>
          </View>
          <Pressable onPress={toggleTheme} style={styles.themeButton}>
            <Text style={styles.themeIcon}>{isDark ? '\u2600\uFE0F' : '\uD83C\uDF19'}</Text>
          </Pressable>
        </Animated.View>

        {/* Stats row: XP Ring + Streak */}
        <Animated.View entering={FadeIn.delay(200).duration(400)} style={styles.statsRow}>
          <XpProgressRing
            progress={levelResult.progress}
            level={levelResult.level}
            icon={levelResult.icon}
            size={80}
          />
          <View style={styles.xpInfo}>
            <Text style={[styles.xpText, { color: isDark ? '#F8F9FA' : '#1A1A2E' }]}>
              {profile.totalXp} XP
            </Text>
            <Text style={[styles.xpSubtext, { color: '#999' }]}>
              {levelResult.xpToNext > 0
                ? `${levelResult.xpToNext} XP to ${GAMIFICATION.LEVEL_NAMES[levelResult.level]}`
                : 'Max Level!'}
            </Text>
          </View>
          <StreakFlame streak={profile.currentStreak} flameLevel={flameLevel} size={56} />
        </Animated.View>

        {/* Daily progress bar */}
        <Animated.View entering={FadeIn.delay(300).duration(400)} style={styles.progressSection}>
          <View style={styles.progressHeader}>
            <Text style={[styles.progressLabel, { color: isDark ? '#F8F9FA' : '#1A1A2E' }]}>
              Daily Progress
            </Text>
            <Text style={[styles.progressCount, { color: '#999' }]}>
              {completedIds.size}/{activeHabitsCount}
            </Text>
          </View>
          <View
            style={[
              styles.progressBarBg,
              { backgroundColor: isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.06)' },
            ]}
          >
            <Animated.View
              style={[
                styles.progressBarFill,
                {
                  backgroundColor: AppColors.primary,
                  width: `${Math.min(progress * 100, 100)}%`,
                },
              ]}
            />
          </View>
        </Animated.View>

        {/* Section header */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: isDark ? '#F8F9FA' : '#1A1A2E' }]}>
            Habits
          </Text>
          <Pressable
            onPress={() => router.push('/add')}
            style={styles.addButton}
          >
            <Text style={[styles.addButtonText, { color: AppColors.primary }]}>
              + Add
            </Text>
          </Pressable>
        </View>

        {/* Habit list */}
        {habits.map((habit, index) => {
          const isCompleted = completedIds.has(habit.id);
          return (
            <Animated.View
              key={habit.id}
              entering={FadeInRight.delay(300 + index * 80).duration(400)}
            >
              <HabitCard
                habit={habit}
                isCompleted={isCompleted}
                onComplete={() => {
                  if (!isCompleted) handleComplete(habit.id);
                }}
                onTap={() => router.push(`/detail/${habit.id}`)}
              />
            </Animated.View>
          );
        })}

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Confetti overlay */}
      <ConfettiEffect ref={confettiRef} />

      {/* XP Toast */}
      {toast && (
        <View style={styles.toastContainer} pointerEvents="none">
          <XpToast
            key={toast.key}
            xp={toast.xp}
            onComplete={() => setToast(null)}
          />
        </View>
      )}

      {/* Level-up modal */}
      <Modal visible={showLevelUp} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <LevelUpExplosion ref={explosionRef} />
          <View
            style={[
              styles.levelUpCard,
              { backgroundColor: isDark ? '#0F0F23' : '#F8F9FA' },
            ]}
          >
            <Text style={styles.levelUpIcon}>
              {levelIcons[levelUpInfo.icon] || '\uD83C\uDF3F'}
            </Text>
            <Text style={[styles.levelUpTitle, { color: isDark ? '#F8F9FA' : '#1A1A2E' }]}>
              Level Up!
            </Text>
            <Text style={[styles.levelUpName, { color: AppColors.primary }]}>
              {levelUpInfo.name}
            </Text>
            <Pressable
              onPress={() => setShowLevelUp(false)}
              style={[styles.continueButton, { backgroundColor: AppColors.primary }]}
            >
              <Text style={styles.continueText}>Continue</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  greetingContainer: {
    flex: 1,
  },
  greeting: {
    fontSize: 14,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    marginTop: 2,
  },
  themeButton: {
    padding: 8,
  },
  themeIcon: {
    fontSize: 24,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  xpInfo: {
    flex: 1,
    marginLeft: 16,
  },
  xpText: {
    fontSize: 20,
    fontWeight: '700',
  },
  xpSubtext: {
    fontSize: 13,
    marginTop: 4,
  },
  progressSection: {
    marginBottom: 24,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  progressLabel: {
    fontSize: 14,
    fontWeight: '600',
  },
  progressCount: {
    fontSize: 14,
    fontWeight: '500',
  },
  progressBarBg: {
    height: 10,
    borderRadius: 6,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 6,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  addButton: {
    padding: 8,
  },
  addButtonText: {
    fontSize: 15,
    fontWeight: '600',
  },
  toastContainer: {
    position: 'absolute',
    top: 100,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  levelUpCard: {
    margin: 32,
    padding: 32,
    borderRadius: 24,
    alignItems: 'center',
  },
  levelUpIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  levelUpTitle: {
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 8,
  },
  levelUpName: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 24,
  },
  continueButton: {
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 12,
  },
  continueText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
