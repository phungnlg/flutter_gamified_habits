import React from 'react';
import { Tabs } from 'expo-router';
import { Text } from 'react-native';
import { useAppStore } from '../../src/presentation/store';
import { AppColors } from '../../src/core/theme/appTheme';

export default function TabLayout() {
  const isDark = useAppStore((s) => s.isDarkMode);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: isDark ? AppColors.primaryLight : AppColors.primary,
        tabBarInactiveTintColor: isDark ? '#9CA3AF' : '#6B7280',
        tabBarStyle: {
          backgroundColor: isDark ? '#1A1A2E' : '#FFFFFF',
          borderTopColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)',
          elevation: 8,
          height: 85,
          paddingBottom: 25,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, focused }) => (
            <Text style={{ fontSize: 22 }}>
              {focused ? '\uD83C\uDFE0' : '\uD83C\uDFE1'}
            </Text>
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, focused }) => (
            <Text style={{ fontSize: 22 }}>
              {focused ? '\uD83D\uDC64' : '\uD83D\uDC65'}
            </Text>
          ),
        }}
      />
      <Tabs.Screen
        name="rewards"
        options={{
          title: 'Rewards',
          tabBarIcon: ({ color, focused }) => (
            <Text style={{ fontSize: 22 }}>
              {focused ? '\uD83C\uDFC6' : '\uD83C\uDFC5'}
            </Text>
          ),
        }}
      />
    </Tabs>
  );
}
