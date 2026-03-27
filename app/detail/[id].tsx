import React from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import { useAppStore } from '../../src/presentation/store';
import { DetailScreen } from '../../src/presentation/screens/detail/DetailScreen';

export default function DetailRoute() {
  const isDark = useAppStore((s) => s.isDarkMode);

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: isDark ? '#0F0F23' : '#F8F9FA' }]}
    >
      <DetailScreen />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
