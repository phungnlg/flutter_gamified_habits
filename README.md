# React Native Gamified Habits

A polished daily habit tracker with full gamification mechanics - XP, levels, streaks, badges, confetti particles, and haptic feedback. Built with React Native/Expo to demonstrate production-grade animations, SVG graphics, gesture interactions, and clean architecture.

Converted from a Flutter implementation to React Native/Expo TypeScript.

## Screenshots

| Home (Light) | Home (Dark) | Profile | Detail | Rewards |
|:---:|:---:|:---:|:---:|:---:|
| ![Home Light](screenshots/01_home_light.png) | ![Home Dark](screenshots/02_home_dark.png) | ![Profile](screenshots/03_profile.png) | ![Detail](screenshots/05_detail.png) | ![Rewards](screenshots/04_rewards.png) |

## What This Demonstrates

- **React Native SVG** for XP progress ring (animated arc), calendar heatmap, and confetti particle system
- **Swipe-to-complete** gesture with `react-native-gesture-handler` + `react-native-reanimated` and haptic feedback via `expo-haptics`
- **Gamification engine**: XP with streak multiplier + combo bonus, 10 level progression, 12 achievement badges
- **react-native-reanimated** entering/layout animations for staggered list entrances and micro-interactions
- **Zustand** state management with a single store pattern (converted from Riverpod)
- **AsyncStorage** local persistence with JSON serialization (converted from Hive)
- **Expo Router** file-based routing with tab navigation and modal presentations
- **Dark mode** toggle with full theme support
- **Swipe gesture** on habit cards for quick completion
- **Clean Architecture**: Presentation -> Domain -> Data layer separation

## Architecture

```
+-------------------------------------------------------------+
|                       Presentation                            |
|  +-----------+  +----------+  +----------------------------+ |
|  |  Screens  |  |  Store   |  |     Shared Components      | |
|  |  (Home,   |  |  (Zustand|  |  (XpRing, Flame, Confetti, | |
|  |  Detail,  |  |   single |  |   Toast, Calendar, Bounce) | |
|  |  Profile, |  |   store) |  |                            | |
|  |  Rewards) |  |          |  |                            | |
|  +-----+-----+  +----+-----+  +----------------------------+ |
|        |              |                                       |
+--------+--------------+---------------------------------------+
|        v              v         Domain                        |
|  +----------------+  +----------------------------------+     |
|  |   UseCases     |  |           Services                |     |
|  | (Complete      |  |  (XP, Streak, Level, Badge)       |     |
|  |  Habit)        |  |                                   |     |
|  +-------+--------+  +----------------------------------+     |
|          |                                                    |
+----------+----------------------------------------------------+
|          v              Data                                  |
|  +----------------+  +----------------------------+           |
|  | Repositories   |  |   Models (TS interfaces)   |           |
|  | (Habit,        |  |  (Habit, Completion,        |           |
|  |  Profile)      |  |   UserProfile)              |           |
|  +-------+--------+  +----------------------------+           |
|          |                                                    |
|          v                                                    |
|  +----------------+                                           |
|  | AsyncStorage   |                                           |
|  +----------------+                                           |
+---------------------------------------------------------------+
```

## Project Structure

```
app/                                  # Expo Router file-based routing
  _layout.tsx                        # Root layout (GestureHandler, init)
  add.tsx                            # Add habit modal route
  (tabs)/
    _layout.tsx                      # Tab bar layout
    index.tsx                        # Home tab
    profile.tsx                      # Profile tab
    rewards.tsx                      # Rewards tab
  detail/
    [id].tsx                         # Habit detail route

src/
  core/
    constants/
      gamification.ts               # XP formulas, level thresholds
      badgeDefinitions.ts           # 12 badge definitions
      defaultHabits.ts              # 5 starter habits
    theme/
      appTheme.ts                   # Light/dark themes, color palette
    services/
      hapticService.ts              # expo-haptics wrapper
  data/
    models/
      types.ts                      # TypeScript interfaces (Habit, Completion, UserProfile)
    repositories/
      habitRepository.ts            # AsyncStorage CRUD for habits + completions
      profileRepository.ts          # AsyncStorage CRUD for user profile
  domain/
    services/
      xpService.ts                  # Base XP + streak multiplier + combo
      streakService.ts              # Daily streak logic + freeze
      levelService.ts               # Level from XP + progress calc
      badgeService.ts               # 12 badge condition checks
    usecases/
      completeHabit.ts              # Orchestrates full completion flow
  presentation/
    store.ts                        # Zustand store (replaces Riverpod providers)
    shared/
      XpProgressRing.tsx            # Animated SVG XP ring
      StreakFlame.tsx               # Pulsing flame with streak count
      ConfettiEffect.tsx            # Confetti + level-up explosion (SVG particles)
      BounceTap.tsx                 # Scale bounce + haptic wrapper
      XpToast.tsx                   # +XP float-up notification
      CompletionCalendar.tsx        # GitHub-style heatmap (SVG)
    screens/
      home/
        HomeScreen.tsx              # Main screen: habits, XP ring, streak
        HabitCard.tsx               # Swipe-to-complete card
        AddHabitSheet.tsx           # Bottom sheet with icon/color picker
      detail/
        DetailScreen.tsx            # Habit detail with calendar heatmap
      profile/
        ProfileScreen.tsx           # Level badge, counters, badge grid
      rewards/
        RewardsScreen.tsx           # Badge list, level milestones
```

## Gamification Mechanics

### XP Calculation

```
Total XP = (Base XP x Streak Multiplier) + Combo Bonus

Base XP:           50 per completion
Streak Multiplier: 1.0 + (streak_days x 0.1), capped at 2.0x
Combo Bonus:       +10 XP per extra habit completed that day
```

| Streak Days | Multiplier | Base XP Result |
|-------------|-----------|----------------|
| 0           | 1.0x      | 50 XP          |
| 5           | 1.5x      | 75 XP          |
| 10+         | 2.0x      | 100 XP         |

### Level Progression

Threshold formula: `100 x n^1.8`

| Level | Name       | XP Required |
|-------|-----------|-------------|
| 1     | Seedling   | 0           |
| 2     | Sprout     | 348         |
| 3     | Sapling    | 835         |
| 4     | Bush       | 1,468       |
| 5     | Young Tree | 2,246       |
| 6     | Tree       | 3,167       |
| 7     | Oak        | 4,228       |
| 8     | Ancient Oak| 5,427       |
| 9     | Elder Tree | 6,761       |
| 10    | World Tree | 8,228       |

### Badges (12 total)

| Badge          | Condition                        |
|---------------|----------------------------------|
| First Step     | Complete your first habit        |
| Hat Trick      | 3 habits in one day              |
| Perfect Day    | All habits in one day            |
| On Fire        | 7-day streak                     |
| Week Warrior   | All habits daily for a week      |
| Fortnight      | 14-day streak                    |
| Monthly Master | 30-day streak                    |
| Centurion      | 100 total completions            |
| Early Bird     | Complete before 8 AM             |
| Night Owl      | Complete after 10 PM             |
| Diversified    | 5+ active habits                 |
| Level Five     | Reach level 5                    |

### Streaks

- Increments on consecutive days with at least one completion
- Resets to 1 on a missed day
- One free freeze per week (preserves streak)
- Flame animation grows at milestones: 3, 7, 14, 30 days

## Key Animations

| Animation | Implementation |
|-----------|---------------|
| XP Progress Ring | `react-native-svg` animated Circle + `reanimated` shared values |
| Confetti Burst | Custom SVG particle system (25 particles, gravity, fade) |
| Level-Up Explosion | Full-screen 50-particle SVG burst |
| Streak Flame | Pulsing scale via `reanimated` withRepeat |
| Habit Cards | Staggered `FadeInRight` entering animations |
| Badge Grid | Staggered `FadeInDown` entrance |
| XP Toast | Float-up translateY + fade-out via `reanimated` |
| Bounce Tap | Spring scale on press via `reanimated` |
| Calendar Heatmap | SVG Rect grid with intensity-based fill colors |
| Swipe-to-Complete | `PanGestureHandler` with animated translateX |
| Daily Progress | Width-based progress bar |

## Flutter to React Native Conversion Map

| Flutter | React Native/Expo |
|---------|-------------------|
| Riverpod (StateNotifier) | Zustand store |
| GoRouter | Expo Router (file-based) |
| Freezed models | TypeScript interfaces |
| Hive (JSON boxes) | AsyncStorage + JSON |
| CustomPainter (XP ring) | react-native-svg + reanimated |
| CustomPainter (calendar) | react-native-svg Rect grid |
| CustomPainter (confetti) | SVG Circle particle system |
| flutter_animate | react-native-reanimated entering animations |
| HapticFeedback | expo-haptics |
| Dismissible (swipe) | PanGestureHandler + reanimated |
| BottomNavigationBar | Expo Router Tabs |
| Theme (Material3) | Custom theme object + Zustand toggle |

## Prerequisites

- Node.js 18+
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator (Xcode 16+) or Android Emulator

## Build & Run

```bash
# Install dependencies
npm install

# Start Expo dev server
npx expo start

# Run on iOS Simulator
npx expo run:ios

# Run on Android Emulator
npx expo run:android
```

## Tech Stack

| Package | Purpose |
|---------|---------|
| `expo` ~55 | Framework and build tooling |
| `expo-router` | File-based routing with tab navigation |
| `react-native-reanimated` | Performant animations (entering, shared values) |
| `react-native-gesture-handler` | Swipe gestures for habit completion |
| `react-native-svg` | XP ring, calendar heatmap, confetti particles |
| `zustand` | Lightweight state management |
| `@react-native-async-storage/async-storage` | Local persistence |
| `expo-haptics` | Haptic feedback on interactions |
| `uuid` | Unique habit/completion IDs |
