import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { NotificationItem } from '../../types/authTypes';
import { premiumColors, radii, spacing, fontSize, fontWeight } from '../../theme';
import { subscribeToForegroundNotifications } from '../../services/notificationService';

const ForegroundNotificationBanner: React.FC = () => {
  const [notification, setNotification] = useState<NotificationItem | null>(null);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | null = null;

    const unsubscribe = subscribeToForegroundNotifications((nextNotification) => {
      setNotification(nextNotification);

      if (timer) {
        clearTimeout(timer);
      }

      timer = setTimeout(() => {
        setNotification(null);
      }, 4500);
    });

    return () => {
      unsubscribe();
      if (timer) {
        clearTimeout(timer);
      }
    };
  }, []);

  if (!notification) {
    return null;
  }

  return (
    <Pressable style={styles.wrap} onPress={() => setNotification(null)}>
      <View style={styles.iconWrap}>
        <MaterialCommunityIcons
          name="bell-ring-outline"
          size={20}
          color={premiumColors.goldLight}
        />
      </View>
      <View style={styles.copy}>
        <Text style={styles.title} numberOfLines={1}>
          {notification.title}
        </Text>
        <Text style={styles.body} numberOfLines={2}>
          {notification.body}
        </Text>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    top: spacing.xl3,
    left: spacing.base,
    right: spacing.base,
    zIndex: 1000,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: premiumColors.hairlineStrong,
    backgroundColor: premiumColors.panel,
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.base,
  },
  iconWrap: {
    width: 38,
    height: 38,
    borderRadius: radii.circle,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: premiumColors.glowSoft,
    marginRight: spacing.base,
  },
  copy: {
    flex: 1,
  },
  title: {
    color: premiumColors.text,
    fontSize: fontSize.base,
    fontWeight: fontWeight.bold,
  },
  body: {
    marginTop: 2,
    color: premiumColors.textSoft,
    fontSize: fontSize.sm,
  },
});

export default ForegroundNotificationBanner;
