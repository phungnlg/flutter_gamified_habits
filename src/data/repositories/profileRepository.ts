import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserProfile, DEFAULT_PROFILE } from '../models/types';

const PROFILE_KEY = '@gamified_habits/profile';

export class ProfileRepository {
  private profile: UserProfile = { ...DEFAULT_PROFILE };

  async init(): Promise<void> {
    const json = await AsyncStorage.getItem(PROFILE_KEY);
    this.profile = json ? JSON.parse(json) : { ...DEFAULT_PROFILE };
  }

  getProfile(): UserProfile {
    return { ...this.profile };
  }

  async saveProfile(profile: UserProfile): Promise<void> {
    this.profile = { ...profile };
    await AsyncStorage.setItem(PROFILE_KEY, JSON.stringify(this.profile));
  }
}
