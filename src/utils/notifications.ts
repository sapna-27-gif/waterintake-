import { Platform } from 'react-native';
import notifee, { TimestampTrigger, TriggerType, RepeatFrequency } from '@notifee/react-native';

export async function scheduleReminder(minutesInterval: number) {
  const trigger: TimestampTrigger = {
    type: TriggerType.TIMESTAMP,
    timestamp: Date.now() + minutesInterval * 60 * 1000,
    repeatFrequency: RepeatFrequency.HOURLY, // use enum, not string
  };

  await notifee.createTriggerNotification(
    {
      title: 'Time to drink water',
      body: 'Stay hydrated! Log your water intake now.',
      android: {
        channelId: 'hydration',
      },
    },
    trigger,
  );
}
