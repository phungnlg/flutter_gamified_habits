import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { AppColors } from '../../../core/theme/appTheme';
import { GAMIFICATION, xpForLevel } from '../../../core/constants/gamification';
import { BADGE_DEFINITIONS, BadgeDefinition } from '../../../core/constants/badgeDefinitions';
import { useAppStore } from '../../store';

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

export function RewardsScreen() {
  const isDark = useAppStore((s) => s.isDarkMode);
  const profile = useAppStore((s) => s.profile);
  const getLevelResult = useAppStore((s) => s.getLevelResult);
  const levelResult = getLevelResult();
  const unlockedBadgeIds = new Set(profile.unlockedBadgeIds);

  const unlockedBadges = BADGE_DEFINITIONS.filter((b) =>
    unlockedBadgeIds.has(b.id)
  );
  const lockedBadges = BADGE_DEFINITIONS.filter(
    (b) => !unlockedBadgeIds.has(b.id)
  );

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: isDark ? '#0F0F23' : '#F8F9FA' },
      ]}
    >
      {/* Header */}
      <View style={styles.header}>
        <Text
          style={[
            styles.headerTitle,
            { color: isDark ? '#F8F9FA' : '#1A1A2E' },
          ]}
        >
          Rewards
        </Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Current level highlight */}
        <Animated.View entering={FadeIn.duration(500)} style={styles.levelHighlight}>
          <Text style={styles.levelEmoji}>
            {LEVEL_ICON_MAP[levelResult.icon] || '\uD83C\uDF3F'}
          </Text>
          <Text
            style={[
              styles.levelName,
              { color: isDark ? '#F8F9FA' : '#1A1A2E' },
            ]}
          >
            {levelResult.levelName}
          </Text>
          <Text style={[styles.levelLabel, { color: AppColors.primary }]}>
            Level {levelResult.level}
          </Text>
        </Animated.View>

        {/* Unlocked badges */}
        <Text
          style={[
            styles.sectionTitle,
            { color: isDark ? '#F8F9FA' : '#1A1A2E' },
          ]}
        >
          Unlocked Badges
        </Text>
        {unlockedBadges.length === 0 ? (
          <View style={styles.emptyBadges}>
            <Text style={styles.lockIcon}>{'\uD83D\uDD12'}</Text>
            <Text style={styles.emptyText}>
              Complete habits to unlock badges!
            </Text>
          </View>
        ) : (
          unlockedBadges.map((badge) => (
            <BadgeCard key={badge.id} badge={badge} locked={false} isDark={isDark} />
          ))
        )}

        {/* Locked badges */}
        <Text
          style={[
            styles.sectionTitle,
            { color: isDark ? '#F8F9FA' : '#1A1A2E', marginTop: 32 },
          ]}
        >
          Locked Badges
        </Text>
        {lockedBadges.map((badge) => (
          <BadgeCard key={badge.id} badge={badge} locked isDark={isDark} />
        ))}

        {/* Level milestones */}
        <Text
          style={[
            styles.sectionTitle,
            { color: isDark ? '#F8F9FA' : '#1A1A2E', marginTop: 32 },
          ]}
        >
          Level Milestones
        </Text>
        {Array.from({ length: GAMIFICATION.MAX_LEVEL }, (_, i) => {
          const lvl = i + 1;
          const reached = levelResult.level >= lvl;
          const iconKey = GAMIFICATION.LEVEL_ICONS[i];
          return (
            <View
              key={lvl}
              style={[
                styles.milestoneCard,
                {
                  backgroundColor: reached
                    ? `${AppColors.primary}1A`
                    : 'rgba(150,150,150,0.05)',
                  borderColor: reached
                    ? `${AppColors.primary}4D`
                    : 'transparent',
                  borderWidth: reached ? 1 : 0,
                },
              ]}
            >
              <Text style={styles.milestoneIcon}>
                {LEVEL_ICON_MAP[iconKey] || '\uD83C\uDF3F'}
              </Text>
              <View style={styles.milestoneInfo}>
                <Text
                  style={[
                    styles.milestoneName,
                    {
                      fontWeight: '600',
                      color: reached
                        ? isDark
                          ? '#F8F9FA'
                          : '#1A1A2E'
                        : '#999',
                    },
                  ]}
                >
                  {GAMIFICATION.LEVEL_NAMES[i]}
                </Text>
                <Text style={styles.milestoneXp}>
                  {xpForLevel(lvl)} XP required
                </Text>
              </View>
              <Text style={{ fontSize: 16 }}>
                {reached ? '\u2705' : '\u26AA'}
              </Text>
            </View>
          );
        })}

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

function BadgeCard({
  badge,
  locked,
  isDark,
}: {
  badge: BadgeDefinition;
  locked: boolean;
  isDark: boolean;
}) {
  return (
    <View
      style={[
        styles.badgeCard,
        {
          backgroundColor: locked
            ? 'rgba(150,150,150,0.05)'
            : `${badge.color}1A`,
          borderColor: locked ? 'transparent' : `${badge.color}4D`,
          borderWidth: locked ? 0 : 1,
        },
      ]}
    >
      <View
        style={[
          styles.badgeIconContainer,
          {
            backgroundColor: locked
              ? 'rgba(150,150,150,0.15)'
              : `${badge.color}33`,
          },
        ]}
      >
        <Text style={[styles.badgeEmoji, { opacity: locked ? 0.4 : 1 }]}>
          {badge.icon}
        </Text>
      </View>
      <View style={styles.badgeInfo}>
        <Text
          style={[
            styles.badgeName,
            { color: locked ? '#999' : isDark ? '#F8F9FA' : '#1A1A2E' },
          ]}
        >
          {badge.name}
        </Text>
        <Text style={styles.badgeDesc}>{badge.description}</Text>
      </View>
      {locked && (
        <Text style={{ fontSize: 16, color: '#999' }}>{'\uD83D\uDD12'}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 8,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
  },
  levelHighlight: {
    alignItems: 'center',
    marginBottom: 32,
  },
  levelEmoji: {
    fontSize: 72,
  },
  levelName: {
    fontSize: 28,
    fontWeight: '800',
    marginTop: 8,
  },
  levelLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
  },
  emptyBadges: {
    alignItems: 'center',
    padding: 32,
  },
  lockIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  emptyText: {
    color: '#999',
    fontSize: 14,
  },
  badgeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 14,
    marginBottom: 8,
  },
  badgeIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeEmoji: {
    fontSize: 24,
  },
  badgeInfo: {
    flex: 1,
    marginLeft: 12,
  },
  badgeName: {
    fontWeight: '600',
    fontSize: 14,
  },
  badgeDesc: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
  },
  milestoneCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    marginBottom: 8,
  },
  milestoneIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  milestoneInfo: {
    flex: 1,
  },
  milestoneName: {
    fontSize: 14,
  },
  milestoneXp: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
  },
});
