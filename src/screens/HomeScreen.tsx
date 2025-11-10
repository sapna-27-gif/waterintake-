import React, { useEffect, useState } from 'react';
import { View, Text, Button } from 'react-native';
import { addWaterLog, getTodayLogs } from '../api/firestore';
import { useAuth } from '../hooks/useAuth';
import { signOut } from '../api/auth';

export const HomeScreen = () => {
  const { user } = useAuth();
  const [todayTotal, setTodayTotal] = useState(0);

  const fetchLogs = async () => {
    if (!user) return;
    const logs = await getTodayLogs(user.uid);
    const sum = logs.reduce((acc, l: any) => acc + l.amount, 0);
    setTodayTotal(sum);
  };

  useEffect(() => {
    fetchLogs();
  }, [user]);

  const handleAdd = async (amount: number) => {
    if (!user) return;
    await addWaterLog(user.uid, amount);
    fetchLogs();
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Hello, {user?.displayName || 'User'}!</Text>
      <Text>Today's total: {todayTotal} ml</Text>
      <Button title="Add 200ml" onPress={() => handleAdd(200)} />
      <Button title="Add 500ml" onPress={() => handleAdd(500)} />
      <Button title="Sign Out" onPress={signOut} />
    </View>
  );
};
