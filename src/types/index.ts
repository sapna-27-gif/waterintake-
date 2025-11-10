import type { FirebaseFirestoreTypes } from '@react-native-firebase/firestore';

export type User = {
  uid: string;
  displayName?: string;
  email?: string;
  phoneNumber?: string;
  goalMl: number;
  unit: 'ml' | 'oz';
  createdAt: FirebaseFirestoreTypes.Timestamp;
};

export type WaterLog = {
  id: string;
  amountMl: number;
  timestamp: FirebaseFirestoreTypes.Timestamp;
};
