import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

type Props = {
  progress: number; // e.g. 0.6 for 60%
  goal: number;
};

const ProgressRing: React.FC<Props> = ({ progress, goal }) => (
  <View style={styles.container}>
    <View style={styles.circle}>
      <Text style={styles.text}>{Math.round(progress * 100)}%</Text>
      <Text style={styles.sub}>of {goal}ml</Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: { alignItems: 'center', marginVertical: 20 },
  circle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 8,
    borderColor: '#2196F3',
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: { fontSize: 22, fontWeight: '700', color: '#2196F3' },
  sub: { fontSize: 12, color: '#444' },
});

export default ProgressRing;
