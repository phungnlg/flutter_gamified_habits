import React from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { AppColors } from '../../../core/theme/appTheme';
import { GAMIFICATION, xpForLevel } from '../../../core/constants/gamification';
import { BADGE_DEFINITIONS, BadgeId } from '../../../core/constants/badgeDefinitions';
import { useAppStore } from '../../store';
import { XpProgressRing } from '../../shared/XpProgressRing';

const LEVEL_ICON_MAP: Record<string, string> = {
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

export function ProfileScreen() {
  const isDark = useAppStore((s) => s.isDarkMode);
  const toggleTheme = useAppStore((s) => s.toggleTheme);
  const profile = useAppStore((s) => s.profile);
  const getLevelResult = useAppStore((s) => s.getLevelResult);
  const levelResult = getLevelResult();
  const unlockedBadgeIds = new Set(profile.unlockedBadgeIds);

  return (
    <View style={[styles.container, { backgroundColor: isDark ? '#0F0F23' : '#F8F9FA' }]}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: isDark ? '#F8F9FA' : '#1A1A2E' }]}>
          Profile
        </Text>
        <Pressable onPress={toggleTheme} style={styles.themeBtn}>
          <Text style={styles.themeIcon}>{isDark ? '\u2600\uFE0F' : '\uD83C\uDF19'}</Text>
        </Pressable>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Level badge with gradient border */}
        <Animated.View entering={FadeIn.duration(500)} style={[styles.levelCard, { borderColor: `${AppColors.primary}33` }]}>
          <XpProgressRing
            progress={levelResult.progress}
            level={levelResult.level}
            icon={levelResult.icon}
            size={120}
          />
          <Text style={[styles.levelName, { color: isDark ? '#F8F9FA' : '#1A1A2E' }]}>
            {levelResult.levelName}
          </Text>
          <Text style={styles.xpCount}>{profile.totalXp} XP</Text>
        </Animated.View>

        {/* Stats counters */}
        <Animated.View entering={FadeInDown.delay(200).duration(400)} style={styles.statsRow}>
          <AnimatedCounter
            label="Completions"
            value={profile.totalCompletions}
            icon={'\u2705'}
            color={AppColors.success}
            isDark={isDark}
          />
          <AnimatedCounter
            label="Current Streak"
            value={profile.currentStreak}
            icon={'\uD83D\uDD25'}
            color={AppColors.streakOrange}
            isDark={isDark}
          />
          <AnimatedCounter
            label="Best Streak"
            value={profile.longestStreak}
            icon={'\uD83C\uDFC6'}
            color={AppColors.xpGold}
            isDark={isDark}
          />
        </Animated.View>

        {/* Level progress */}
        <Animated.View
          entering={FadeInDown.delay(300).duration(400)}
          style={[
            styles.progressCard,
            { backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : '#FFFFFF' },
          ]}
        >
          <Text style={[styles.sectionTitle, { color: isDark ? '#F8F9FA' : '#1A1A2E' }]}>
            Level Progress
          </Text>
          {Array.from({ length: GAMIFICATION.MAX_LEVEL }, (_, i) => {
            const lvl = i + 1;
            const isReached = levelResult.level >= lvl;
            const isCurrent = levelResult.level === lvl;
            const iconKey = GAMIFICATION.LEVEL_ICONS[i];
            return (
              <View key={lvl} style={styles.levelRow}>
                <Text style={styles.levelRowIcon}>
                  {LEVEL_ICON_MAP[iconKey] || '\uD83C\uDF3F'}
                </Text>
                <Text
                  style={[
                    styles.levelRowName,
                    {
                      fontWeight: isCurrent ? '700' : '400',
                      color: isReached ? (isDark ? '#F8F9FA' : '#1A1A2E') : '#999',
                    },
                  ]}
                >
                  Lv {lvl} - {GAMIFICATION.LEVEL_NAMES[i]}
                </Text>
                <Text style={styles.levelXp}>{xpForLevel(lvl)} XP</Text>
                <Text style={{ fontSize: 16, marginLeft: 8 }}>
                  {isReached ? '\u2705' : '\u26AA'}
                </Text>
              </View>
            );
          })}
        </Animated.View>

        {/* Badge grid */}
        <Text style={[styles.badgesTitle, { color: isDark ? '#F8F9FA' : '#1A1A2E' }]}>
          Badges
        </Text>
        <Animated.View entering={FadeInDown.delay(400).duration(400)} style={styles.badgeGrid}>
          {BADGE_DEFINITIONS.map((badge, i) => {
            const isUnlocked = unlockedBadgeIds.has(badge.id);
            return (
              <View
                key={badge.id}
                style={[
                  styles.badgeCell,
                  {
                    backgroundColor: isUnlocked
                      ? `${badge.color}26`
                      : 'rgba(150,150,150,0.1)',
                    borderColor: isUnlocked ? `${badge.color}66` : 'transparent',
                    borderWidth: isUnlocked ? 1 : 0,
                  },
                ]}
              >
                <Text style={styles.badgeIcon}>{badge.icon}</Text>
                <Text
                  style={[
                    styles.badgeName,
                    { color: isUnlocked ? (isDark ? '#F8F9FA' : '#1A1A2E') : '#999' },
                  ]}
                >
                  {badge.name}
                </Text>
              </View>
            );
          })}
        </Animated.View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

function AnimatedCounter({
  label,
  value,
  icon,
  color,
  isDark,
}: {
  label: string;
  value: number;
  icon: string;
  color: string;
  isDark: boolean;
}) {
  return (
    <View style={[styles.counterCard, { backgroundColor: `${color}1A` }]}>
      <Text style={styles.counterIcon}>{icon}</Text>
      <Text style={[styles.counterValue, { color: isDark ? '#F8F9FA' : '#1A1A2E' }]}>
        {value}
      </Text>
      <Text style={styles.counterLabel}>{label}</Text>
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
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 8,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
  },
  themeBtn: {
    padding: 8,
  },
  themeIcon: {
    fontSize: 24,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
  },
  levelCard: {
    padding: 24,
    borderRadius: 24,
    borderWidth: 1,
    alignItems: 'center',
    marginBottom: 24,
  },
  levelName: {
    fontSize: 24,
    fontWeight: '800',
    marginTop: 16,
  },
  xpCount: {
    fontSize: 16,
    color: '#999',
    fontWeight: '500',
    marginTop: 4,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 32,
  },
  counterCard: {
    flex: 1,
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
  },
  counterIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  counterValue: {
    fontSize: 22,
    fontWeight: '800',
  },
  counterLabel: {
    fontSize: 11,
    color: '#999',
    textAlign: 'center',
    marginTop: 4,
  },
  progressCard: {
    padding: 20,
    borderRadius: 16,
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 16,
  },
  levelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  levelRowIcon: {
    fontSize: 18,
    marginRight: 10,
  },
  levelRowName: {
    flex: 1,
    fontSize: 14,
  },
  levelXp: {
    fontSize: 12,
    color: '#999',
  },
  badgesTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
  },
  badgeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  badgeCell: {
    width: '30%',
    aspectRatio: 1,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 8,
  },
  badgeIcon: {
    fontSize: 28,
    marginBottom: 6,
  },
  badgeName: {
    fontSize: 11,
    fontWeight: '600',
    textAlign: 'center',
  },
});
