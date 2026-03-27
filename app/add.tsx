import React from 'react';
import { View, StyleSheet } from 'react-native';
import { AddHabitSheet } from '../src/presentation/screens/home/AddHabitSheet';

export default function AddRoute() {
  return (
    <View style={styles.container}>
      <AddHabitSheet />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
});
