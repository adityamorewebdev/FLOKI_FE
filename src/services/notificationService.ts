import { PermissionsAndroid, Platform } from 'react-native';
import auth from '@react-native-firebase/auth';
import messaging, {
  FirebaseMessagingTypes,
} from '@react-native-firebase/messaging';
import notifee, { AndroidImportance } from '@notifee/react-native';
import { API_ENDPOINTS } from '../utils/constants';
import { NotificationItem } from '../types/authTypes';
import { syncPushToken } from './authService';

type ForegroundNotificationListener = (notification: NotificationItem) => void;

const listeners = new Set<ForegroundNotificationListener>();

const normalizeStringMap = (
  data?: { [key: string]: string | object } | null,
): Record<string, string> =>
  Object.entries(data || {}).reduce((acc, [key, value]) => {
    acc[key] = typeof value === 'string' ? value : JSON.stringify(value);
    return acc;
  }, {} as Record<string, string>);

const createAndroidChannel = async () => {
  if (Platform.OS !== 'android') return;

  await notifee.createChannel({
    id: 'floki-default',
    name: 'Floki Notifications',
    importance: AndroidImportance.HIGH,
  });
};

const normalizeRemoteNotification = (
  message: FirebaseMessagingTypes.RemoteMessage,
): NotificationItem => {
  const notificationId =
    typeof message.messageId === 'string'
      ? message.messageId
      : typeof message.data?.notificationId === 'string'
        ? message.data.notificationId
        : `${Date.now()}`;

  return {
    notificationId,
    type:
      (typeof message.data?.type === 'string'
        ? (message.data.type as NotificationItem['type'])
        : 'mining_started'),
    title:
      message.notification?.title ||
      (typeof message.data?.title === 'string' ? message.data.title : 'FLOKI'),
    body:
      message.notification?.body ||
      (typeof message.data?.body === 'string' ? message.data.body : ''),
    isRead: false,
    createdAt: new Date().toISOString(),
    meta: normalizeStringMap(message.data),
  };
};

const publishForegroundNotification = (notification: NotificationItem) => {
  listeners.forEach((listener) => listener(notification));
};

const displayForegroundNotification = async (notification: NotificationItem) => {
  await createAndroidChannel();

  await notifee.displayNotification({
    id: notification.notificationId,
    title: notification.title,
    body: notification.body,
    android: {
      channelId: 'floki-default',
      pressAction: {
        id: 'default',
      },
      smallIcon: 'ic_launcher',
      importance: AndroidImportance.HIGH,
    },
  });
};

export const subscribeToForegroundNotifications = (
  listener: ForegroundNotificationListener,
): (() => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

const requestAndroidNotificationPermission = async () => {
  if (Platform.OS !== 'android' || Platform.Version < 33) {
    return true;
  }

  const result = await PermissionsAndroid.request(
    PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
  );

  return result === PermissionsAndroid.RESULTS.GRANTED;
};

export const ensureNotificationPermissions = async (): Promise<boolean> => {
  const androidGranted = await requestAndroidNotificationPermission();
  if (!androidGranted) {
    return false;
  }

  const authStatus = await messaging().requestPermission();
  return (
    authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
    authStatus === messaging.AuthorizationStatus.PROVISIONAL
  );
};

export const getDevicePushToken = async (): Promise<string> => {
  await ensureNotificationPermissions();
  await createAndroidChannel();
  return messaging().getToken();
};

export const initializeNotifications = async (): Promise<() => void> => {
  await ensureNotificationPermissions();
  await createAndroidChannel();

  const foregroundUnsubscribe = messaging().onMessage(async (message) => {
    const notification = normalizeRemoteNotification(message);
    await displayForegroundNotification(notification);
    publishForegroundNotification(notification);
  });

  const tokenRefreshUnsubscribe = messaging().onTokenRefresh(async (token) => {
    if (auth().currentUser && token) {
      try {
        await syncPushToken(token);
      } catch {
        // Token refresh sync is best-effort.
      }
    }
  });

  return () => {
    foregroundUnsubscribe();
    tokenRefreshUnsubscribe();
  };
};

export const handleBackgroundRemoteMessage = async (
  _message: FirebaseMessagingTypes.RemoteMessage,
) => {
  await createAndroidChannel();
};

const request = async <T>(
  url: string,
  method: 'GET' | 'POST',
): Promise<T> => {
  const user = auth().currentUser;
  if (!user) {
    throw new Error('Not authenticated');
  }

  const token = await user.getIdToken(true);
  const response = await fetch(url, {
    method,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    ...(method === 'POST' ? { body: JSON.stringify({ idToken: token }) } : {}),
  });

  const data = await response.json();
  if (!response.ok || data?.success === false) {
    throw new Error(data?.message || 'Notification request failed.');
  }

  return data as T;
};

export const fetchNotifications = async (): Promise<NotificationItem[]> => {
  const data = await request<{ success: boolean; notifications: NotificationItem[] }>(
    API_ENDPOINTS.NOTIFICATIONS,
    'GET',
  );
  return data.notifications || [];
};

export const markNotificationsRead = async (): Promise<void> => {
  await request(API_ENDPOINTS.NOTIFICATIONS_READ_ALL, 'POST');
};
