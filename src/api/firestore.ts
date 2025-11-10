import firestore from '@react-native-firebase/firestore';

export const addWaterLog = (uid: string, amount: number) => {
  return firestore()
    .collection('users')
    .doc(uid)
    .collection('logs')
    .add({
      amount,
      timestamp: firestore.FieldValue.serverTimestamp(),
    });
};

export const getTodayLogs = async (uid: string) => {
  const today = new Date();
  const startOfDay = new Date(today.setHours(0,0,0,0));
  const snap = await firestore()
    .collection('users')
    .doc(uid)
    .collection('logs')
    .where('timestamp', '>=', startOfDay)
    .get();
  return snap.docs.map(doc => doc.data());
};
