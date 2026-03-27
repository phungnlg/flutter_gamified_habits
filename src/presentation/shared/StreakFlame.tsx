import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { AppColors } from '../../core/theme/appTheme';

interface StreakFlameProps {
  streak: number;
  flameLevel: number;
  size?: number;
}

export function StreakFlame({ streak, flameLevel, size = 48 }: StreakFlameProps) {
  const isActive = streak > 0;
  const scale = useSharedValue(1);

  useEffect(() => {
    if (isActive) {
      scale.value = withRepeat(
        withTiming(1.15, { duration: 600, easing: Easing.inOut(Easing.ease) }),
        -1,
        true
      );
    } else {
      scale.value = 1;
    }
  }, [isActive]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View style={[styles.container, animatedStyle]}>
      <Text style={{ fontSize: size * 0.5 }}>{isActive ? '\uD83D\uDD25' : '\u2744\uFE0F'}</Text>
      <View
        style={[
          styles.badge,
          {
            backgroundColor: isActive
              ? `${AppColors.streakOrange}33`
              : 'rgba(150,150,150,0.2)',
          },
        ]}
      >
        <Text
          style={[
            styles.streakText,
            {
              fontSize: size * 0.28,
              color: isActive ? AppColors.streakOrange : '#999',
            },
          ]}
        >
          {streak}
        </Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
    marginTop: 2,
  },
  streakText: {
    fontWeight: '700',
    textAlign: 'center',
  },
});
