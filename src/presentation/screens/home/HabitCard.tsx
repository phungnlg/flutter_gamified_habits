import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  runOnJS,
  interpolate,
  Extrapolation,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { Habit } from '../../../data/models/types';
import { BounceTap } from '../../shared/BounceTap';
import { useAppStore } from '../../store';

interface HabitCardProps {
  habit: Habit;
  isCompleted: boolean;
  onComplete: () => void;
  onTap: () => void;
}

const SWIPE_THRESHOLD = 80;

export function HabitCard({
  habit,
  isCompleted,
  onComplete,
  onTap,
}: HabitCardProps) {
  const isDark = useAppStore((s) => s.isDarkMode);
  const translateX = useSharedValue(0);

  const panGesture = Gesture.Pan()
    .enabled(!isCompleted)
    .onUpdate((event) => {
      translateX.value = Math.max(0, event.translationX);
    })
    .onEnd(() => {
      if (translateX.value > SWIPE_THRESHOLD) {
        runOnJS(onComplete)();
      }
      translateX.value = withSpring(0, { damping: 15 });
    });

  const cardAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  const bgAnimatedStyle = useAnimatedStyle(() => ({
    opacity: interpolate(
      translateX.value,
      [0, SWIPE_THRESHOLD],
      [0, 1],
      Extrapolation.CLAMP
    ),
  }));

  return (
    <View style={styles.wrapper}>
      {/* Swipe background */}
      <Animated.View
        style={[
          styles.swipeBg,
          bgAnimatedStyle,
        ]}
      >
        <Text style={styles.checkIcon}>{'\u2705'}</Text>
        <Text style={styles.completeText}>Complete</Text>
      </Animated.View>

      <GestureDetector gesture={panGesture}>
        <Animated.View style={cardAnimatedStyle}>
          <BounceTap onPress={onTap}>
            <View
              style={[
                styles.card,
                {
                  backgroundColor: isDark
                    ? 'rgba(255,255,255,0.05)'
                    : '#FFFFFF',
                  borderColor: isCompleted
                    ? 'rgba(76,175,80,0.3)'
                    : 'transparent',
                  borderWidth: isCompleted ? 1.5 : 0,
                },
                !isDark && styles.cardShadow,
              ]}
            >
              {/* Icon circle */}
              <View
                style={[
                  styles.iconCircle,
                  { backgroundColor: `${habit.color}26` },
                ]}
              >
                <Text style={styles.iconText}>{habit.icon}</Text>
              </View>

              {/* Name */}
              <View style={styles.nameContainer}>
                <Text
                  style={[
                    styles.name,
                    {
                      color: isCompleted
                        ? '#999'
                        : isDark
                        ? '#F8F9FA'
                        : '#1A1A2E',
                      textDecorationLine: isCompleted
                        ? 'line-through'
                        : 'none',
                    },
                  ]}
                >
                  {habit.name}
                </Text>
              </View>

              {/* Status indicator */}
              {isCompleted ? (
                <View style={styles.completedBadge}>
                  <Text style={styles.checkMark}>{'\u2713'}</Text>
                </View>
              ) : (
                <Text style={styles.chevron}>{'\u203A'}</Text>
              )}
            </View>
          </BounceTap>
        </Animated.View>
      </GestureDetector>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 10,
    position: 'relative',
  },
  swipeBg: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(76,175,80,0.2)',
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 24,
  },
  checkIcon: {
    fontSize: 24,
  },
  completeText: {
    color: '#4CAF50',
    fontWeight: '600',
    fontSize: 16,
    marginLeft: 8,
  },
  card: {
    padding: 16,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardShadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconText: {
    fontSize: 24,
  },
  nameContainer: {
    flex: 1,
    marginLeft: 14,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
  },
  completedBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(76,175,80,0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkMark: {
    color: '#4CAF50',
    fontSize: 18,
    fontWeight: '700',
  },
  chevron: {
    fontSize: 24,
    color: 'rgba(150,150,150,0.5)',
  },
});
