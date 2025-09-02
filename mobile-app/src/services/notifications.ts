import * as Notifications from 'expo-notifications';

export async function ensurePushPermissions() {
  const settings = await Notifications.getPermissionsAsync();
  if (!settings.granted) {
    await Notifications.requestPermissionsAsync();
  }
}

export async function scheduleLocalNotification(title: string, body: string, secondsFromNow = 1) {
  return Notifications.scheduleNotificationAsync({
    content: { title, body },
    trigger: { seconds: secondsFromNow }
  });
}
