import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

type Props = {
  amount: number;
  timestamp: Date;
};

const WaterLogTile: React.FC<Props> = ({ amount, timestamp }) => (
  <View style={styles.tile}>
    <Text style={styles.amount}>{amount} ml</Text>
    <Text style={styles.time}>{timestamp.toLocaleTimeString()}</Text>
  </View>
);

const styles = StyleSheet.create({
  tile: {
    backgroundColor: '#E3F2FD',
    padding: 10,
    borderRadius: 10,
    marginVertical: 4,
    width: '90%',
  },
  amount: { fontSize: 16, fontWeight: 'bold', color: '#1565C0' },
  time: { fontSize: 12, color: '#555' },
});

export default WaterLogTile;
