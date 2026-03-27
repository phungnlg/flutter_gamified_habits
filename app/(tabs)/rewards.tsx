import React from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import { useAppStore } from '../../src/presentation/store';
import { RewardsScreen } from '../../src/presentation/screens/rewards/RewardsScreen';

export default function RewardsTab() {
  const isDark = useAppStore((s) => s.isDarkMode);

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: isDark ? '#0F0F23' : '#F8F9FA' }]}
    >
      <RewardsScreen />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
