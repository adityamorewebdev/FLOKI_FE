import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { premiumColors } from '../../../theme';
import MenuInfoCTA from '../MenuInfoCTA';
import { styles } from '../MenuInfoContent.styles';
import MenuInfoHeader from '../MenuInfoHeader';
import MenuInfoHero from '../MenuInfoHero';
import {
  fetchNotifications,
  markNotificationsRead,
} from '../../../services/notificationService';
import { NotificationItem } from '../../../types/authTypes';

type Props = {
  onClose: () => void;
};

const getNotificationIcon = (type: NotificationItem['type']) => {
  switch (type) {
    case 'daily_reward':
      return 'gift-outline';
    case 'mining_claimed':
      return 'check-decagram-outline';
    case 'withdrawal_pending':
      return 'bank-transfer-out';
    default:
      return 'pickaxe';
  }
};

const NotificationMenuContent: React.FC<Props> = ({ onClose }) => {
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const loadNotifications = async () => {
      try {
        const items = await fetchNotifications();
        if (!mounted) return;
        setNotifications(items);
        await markNotificationsRead();
      } catch {
        if (!mounted) return;
        setNotifications([]);
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    loadNotifications();

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <>
      <MenuInfoHeader
        title="Notifications"
        subtitle="Live updates for mining, withdrawals, and daily rewards."
        onClose={onClose}
      />
      <MenuInfoHero icon="bell-ring-outline" />
      <View style={styles.section}>
        {loading ? (
          <ActivityIndicator color={premiumColors.goldLight} />
        ) : notifications.length === 0 ? (
          <View style={styles.itemCard}>
            <View style={styles.itemIcon}>
              <MaterialCommunityIcons
                name="bell-off-outline"
                size={20}
                color={premiumColors.goldLight}
              />
            </View>
            <View style={styles.itemCopy}>
              <Text style={styles.itemTitle}>No notifications yet</Text>
              <Text style={styles.itemBody}>
                Your mining, reward, and withdrawal updates will appear here.
              </Text>
            </View>
          </View>
        ) : (
          notifications.map((item) => (
            <View key={item.notificationId} style={styles.itemCard}>
              <View style={styles.itemIcon}>
                <MaterialCommunityIcons
                  name={getNotificationIcon(item.type)}
                  size={20}
                  color={premiumColors.goldLight}
                />
              </View>
              <View style={styles.itemCopy}>
                <Text style={styles.itemTitle}>{item.title}</Text>
                <Text style={styles.itemBody}>{item.body}</Text>
              </View>
            </View>
          ))
        )}
      </View>
      <MenuInfoCTA label="Close" onPress={onClose} />
    </>
  );
};

export default NotificationMenuContent;
