import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { v4 as uuidv4 } from 'uuid';
import { useRouter } from 'expo-router';
import { HapticService } from '../../../core/services/hapticService';
import { AppColors } from '../../../core/theme/appTheme';
import { useAppStore } from '../../store';

const ICONS = [
  '\uD83C\uDFCB\uFE0F', // fitness
  '\uD83D\uDCDA', // books
  '\uD83E\uDDD8', // meditation
  '\uD83D\uDCBB', // code
  '\u270D\uFE0F', // journal
  '\uD83D\uDCA7', // water
  '\uD83C\uDF7D\uFE0F', // food
  '\uD83D\uDE34', // sleep
  '\uD83D\uDEB6', // walk
  '\uD83C\uDFB5', // music
  '\uD83C\uDFA8', // art
  '\uD83C\uDF0D', // language
  '\uD83D\uDCB0', // savings
  '\uD83D\uDCF5', // no phone
  '\uD83C\uDF3A', // flower
  '\uD83E\uDDE0', // brain
];

const COLORS = [
  '#EF5350',
  '#42A5F5',
  '#66BB6A',
  '#AB47BC',
  '#FFCA28',
  '#FF7043',
  '#26C6DA',
  '#EC407A',
  '#8D6E63',
  '#78909C',
  '#5C6BC0',
  '#26A69A',
];

export function AddHabitSheet() {
  const router = useRouter();
  const isDark = useAppStore((s) => s.isDarkMode);
  const habits = useAppStore((s) => s.habits);
  const addHabit = useAppStore((s) => s.addHabit);
  const [name, setName] = useState('');
  const [selectedIconIndex, setSelectedIconIndex] = useState(0);
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);

  const handleSave = async () => {
    const trimmed = name.trim();
    if (!trimmed) return;

    await addHabit({
      id: uuidv4(),
      name: trimmed,
      icon: ICONS[selectedIconIndex],
      color: COLORS[selectedColorIndex],
      order: habits.length,
      isActive: true,
      createdAt: new Date().toISOString(),
    });
    HapticService.success();
    router.back();
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1 }}
    >
      <Pressable style={styles.backdrop} onPress={() => router.back()} />
      <View
        style={[
          styles.sheet,
          { backgroundColor: isDark ? '#0F0F23' : '#F8F9FA' },
        ]}
      >
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Handle */}
          <View style={styles.handleContainer}>
            <View style={styles.handle} />
          </View>

          <Text
            style={[styles.title, { color: isDark ? '#F8F9FA' : '#1A1A2E' }]}
          >
            New Habit
          </Text>

          {/* Name input */}
          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: isDark
                  ? 'rgba(255,255,255,0.05)'
                  : 'rgba(0,0,0,0.04)',
                color: isDark ? '#F8F9FA' : '#1A1A2E',
              },
            ]}
            placeholder="Habit name"
            placeholderTextColor={isDark ? '#9CA3AF' : '#6B7280'}
            value={name}
            onChangeText={setName}
            autoFocus
          />

          {/* Icon picker */}
          <Text
            style={[
              styles.sectionLabel,
              { color: isDark ? '#F8F9FA' : '#1A1A2E' },
            ]}
          >
            Icon
          </Text>
          <View style={styles.grid}>
            {ICONS.map((icon, i) => {
              const isSelected = i === selectedIconIndex;
              return (
                <Pressable
                  key={i}
                  onPress={() => {
                    setSelectedIconIndex(i);
                    HapticService.selection();
                  }}
                  style={[
                    styles.iconCell,
                    {
                      backgroundColor: isSelected
                        ? `${AppColors.primary}26`
                        : 'rgba(150,150,150,0.1)',
                      borderColor: isSelected ? AppColors.primary : 'transparent',
                      borderWidth: isSelected ? 2 : 0,
                    },
                  ]}
                >
                  <Text style={styles.iconEmoji}>{icon}</Text>
                </Pressable>
              );
            })}
          </View>

          {/* Color picker */}
          <Text
            style={[
              styles.sectionLabel,
              { color: isDark ? '#F8F9FA' : '#1A1A2E' },
            ]}
          >
            Color
          </Text>
          <View style={styles.grid}>
            {COLORS.map((color, i) => {
              const isSelected = i === selectedColorIndex;
              return (
                <Pressable
                  key={i}
                  onPress={() => {
                    setSelectedColorIndex(i);
                    HapticService.selection();
                  }}
                  style={[
                    styles.colorCell,
                    {
                      backgroundColor: color,
                      borderColor: isSelected ? '#FFFFFF' : 'transparent',
                      borderWidth: isSelected ? 3 : 0,
                    },
                    isSelected && {
                      shadowColor: color,
                      shadowOffset: { width: 0, height: 0 },
                      shadowOpacity: 0.5,
                      shadowRadius: 8,
                      elevation: 4,
                    },
                  ]}
                >
                  {isSelected && (
                    <Text style={styles.colorCheck}>{'\u2713'}</Text>
                  )}
                </Pressable>
              );
            })}
          </View>

          {/* Save button */}
          <Pressable
            onPress={handleSave}
            style={[styles.saveButton, { backgroundColor: AppColors.primary }]}
          >
            <Text style={styles.saveText}>Create Habit</Text>
          </Pressable>
        </ScrollView>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
  },
  sheet: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    maxHeight: '85%',
  },
  handleContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  handle: {
    width: 40,
    height: 4,
    backgroundColor: '#9CA3AF',
    borderRadius: 2,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 20,
  },
  input: {
    borderRadius: 14,
    padding: 16,
    fontSize: 16,
    marginBottom: 20,
  },
  sectionLabel: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 20,
  },
  iconCell: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconEmoji: {
    fontSize: 22,
  },
  colorCell: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  colorCheck: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  saveButton: {
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 4,
    marginBottom: 20,
  },
  saveText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
