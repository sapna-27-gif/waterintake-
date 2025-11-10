import React, { useEffect, useState } from 'react';
import { View, FlatList } from 'react-native';
import { useAuth } from '../hooks/useAuth';
import { getTodayLogs } from '../api/firestore';
import WaterLogTile from '../components/WaterLogTile';

const HistoryScreen = () => {
  const { user } = useAuth();
  const [logs, setLogs] = useState<any[]>([]);

  useEffect(() => {
    if (user) getTodayLogs(user.uid).then(setLogs);
  }, [user]);

  return (
    <View style={{ flex: 1, alignItems: 'center', marginTop: 20 }}>
      <FlatList
        data={logs}
        keyExtractor={(_, i) => i.toString()}
        renderItem={({ item }) => (
          <WaterLogTile amount={item.amount} timestamp={item.timestamp.toDate()} />
        )}
      />
    </View>
  );
};

export default HistoryScreen;
