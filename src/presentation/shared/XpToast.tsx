import React, { useEffect } from 'react';
import { Text, StyleSheet, View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSequence,
  withDelay,
  Easing,
  runOnJS,
} from 'react-native-reanimated';
import { AppColors } from '../../core/theme/appTheme';

interface XpToastProps {
  xp: number;
  onComplete?: () => void;
}

export function XpToast({ xp, onComplete }: XpToastProps) {
  const translateY = useSharedValue(0);
  const opacity = useSharedValue(1);

  useEffect(() => {
    translateY.value = withTiming(-60, {
      duration: 1200,
      easing: Easing.out(Easing.ease),
    });
    opacity.value = withDelay(
      600,
      withTiming(0, {
        duration: 600,
        easing: Easing.in(Easing.ease),
      })
    );

    const timer = setTimeout(() => {
      onComplete?.();
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
    opacity: opacity.value,
  }));

  return (
    <Animated.View style={[styles.container, animatedStyle]}>
      <Text style={styles.text}>+{xp} XP</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: AppColors.xpGold,
    borderRadius: 20,
    shadowColor: AppColors.xpGold,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 6,
  },
  text: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FFFFFF',
  },
});
