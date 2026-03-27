import AsyncStorage from '@react-native-async-storage/async-storage';
import { Habit, Completion } from '../models/types';

const HABITS_KEY = '@gamified_habits/habits';
const COMPLETIONS_KEY = '@gamified_habits/completions';

export class HabitRepository {
  private habits: Habit[] = [];
  private completions: Completion[] = [];

  async init(): Promise<void> {
    const habitsJson = await AsyncStorage.getItem(HABITS_KEY);
    const completionsJson = await AsyncStorage.getItem(COMPLETIONS_KEY);
    this.habits = habitsJson ? JSON.parse(habitsJson) : [];
    this.completions = completionsJson ? JSON.parse(completionsJson) : [];
  }

  private async persistHabits(): Promise<void> {
    await AsyncStorage.setItem(HABITS_KEY, JSON.stringify(this.habits));
  }

  private async persistCompletions(): Promise<void> {
    await AsyncStorage.setItem(COMPLETIONS_KEY, JSON.stringify(this.completions));
  }

  // Habits
  getAllHabits(): Habit[] {
    return [...this.habits].sort((a, b) => a.order - b.order);
  }

  async saveHabit(habit: Habit): Promise<void> {
    const idx = this.habits.findIndex((h) => h.id === habit.id);
    if (idx >= 0) {
      this.habits[idx] = habit;
    } else {
      this.habits.push(habit);
    }
    await this.persistHabits();
  }

  async deleteHabit(id: string): Promise<void> {
    this.habits = this.habits.filter((h) => h.id !== id);
    await this.persistHabits();
  }

  async reorderHabits(habits: Habit[]): Promise<void> {
    this.habits = habits.map((h, i) => ({ ...h, order: i }));
    await this.persistHabits();
  }

  // Completions
  getAllCompletions(): Completion[] {
    return [...this.completions];
  }

  getCompletionsForHabit(habitId: string): Completion[] {
    return this.completions.filter((c) => c.habitId === habitId);
  }

  getCompletionsForDate(date: Date): Completion[] {
    return this.completions.filter((c) => {
      const d = new Date(c.completedAt);
      return (
        d.getFullYear() === date.getFullYear() &&
        d.getMonth() === date.getMonth() &&
        d.getDate() === date.getDate()
      );
    });
  }

  isHabitCompletedToday(habitId: string): boolean {
    const now = new Date();
    return this.completions.some((c) => {
      const d = new Date(c.completedAt);
      return (
        c.habitId === habitId &&
        d.getFullYear() === now.getFullYear() &&
        d.getMonth() === now.getMonth() &&
        d.getDate() === now.getDate()
      );
    });
  }

  async addCompletion(completion: Completion): Promise<void> {
    this.completions.push(completion);
    await this.persistCompletions();
  }

  getTotalCompletionCount(): number {
    return this.completions.length;
  }
}
