import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Circle, Defs, LinearGradient, Stop } from 'react-native-svg';
import Animated, {
  useSharedValue,
  useAnimatedProps,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { AppColors } from '../../core/theme/appTheme';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

interface XpProgressRingProps {
  progress: number;
  level: number;
  icon: string;
  size?: number;
}

export function XpProgressRing({
  progress,
  level,
  icon,
  size = 100,
}: XpProgressRingProps) {
  const strokeWidth = 8;
  const radius = (size - strokeWidth * 2) / 2;
  const circumference = 2 * Math.PI * radius;

  const animatedProgress = useSharedValue(0);

  useEffect(() => {
    animatedProgress.value = withTiming(progress, {
      duration: 800,
      easing: Easing.out(Easing.cubic),
    });
  }, [progress]);

  const animatedProps = useAnimatedProps(() => ({
    strokeDashoffset: circumference * (1 - animatedProgress.value),
  }));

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
    <View style={[styles.container, { width: size, height: size }]}>
      <Svg width={size} height={size}>
        <Defs>
          <LinearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor={AppColors.primary} />
            <Stop offset="1" stopColor={AppColors.xpGold} />
          </LinearGradient>
        </Defs>
        {/* Background ring */}
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="rgba(150,150,150,0.2)"
          strokeWidth={strokeWidth}
          fill="none"
        />
        {/* Progress ring */}
        <AnimatedCircle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="url(#ringGrad)"
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          animatedProps={animatedProps}
          transform={`rotate(-90, ${size / 2}, ${size / 2})`}
        />
      </Svg>
      <View style={styles.centerContent}>
        <Text style={[styles.icon, { fontSize: size * 0.25 }]}>
          {levelIcons[icon] || '\uD83C\uDF3F'}
        </Text>
        <Text
          style={[
            styles.levelText,
            { fontSize: size * 0.13, color: AppColors.primary },
          ]}
        >
          Lv {level}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  centerContent: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    textAlign: 'center',
  },
  levelText: {
    fontWeight: '700',
    textAlign: 'center',
  },
});
