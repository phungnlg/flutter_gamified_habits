import React from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import { useAppStore } from '../../src/presentation/store';
import { ProfileScreen } from '../../src/presentation/screens/profile/ProfileScreen';

export default function ProfileTab() {
  const isDark = useAppStore((s) => s.isDarkMode);

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: isDark ? '#0F0F23' : '#F8F9FA' }]}
    >
      <ProfileScreen />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
