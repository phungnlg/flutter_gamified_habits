import React from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import { useAppStore } from '../../src/presentation/store';
import { HomeScreen } from '../../src/presentation/screens/home/HomeScreen';

export default function HomeTab() {
  const isDark = useAppStore((s) => s.isDarkMode);

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: isDark ? '#0F0F23' : '#F8F9FA' }]}
    >
      <HomeScreen />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
