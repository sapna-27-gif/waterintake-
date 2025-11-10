import { useEffect, useState } from 'react';
import { addWaterLog, getTodayLogs } from '../api/firestore';

export const useWaterLog = (uid?: string) => {
  const [todayTotal, setTodayTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  const refresh = async () => {
    if (!uid) return;
    setLoading(true);
    const logs = await getTodayLogs(uid);
    const sum = logs.reduce((acc, l: any) => acc + l.amount, 0);
    setTodayTotal(sum);
    setLoading(false);
  };

  const addLog = async (amount: number) => {
    if (!uid) return;
    await addWaterLog(uid, amount);
    refresh();
  };

  useEffect(() => {
    refresh();
  }, [uid]);

  return { todayTotal, addLog, refresh, loading };
};
