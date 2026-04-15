import React, { useState } from 'react';
import { Alert, Modal, Pressable, ScrollView, Text, View } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { MENU_COLORS, styles } from './MenuStyles';
import ConfirmModal from '../common/ConfirmModal';
import { firebaseSignOut } from '../../services/firebase';

export type MenuItemKey =
  | 'transactionHistory'
  | 'leaderDashboard'
  | 'subscriptions'
  | 'notifications'
  | 'otherApps'
  | 'checkUpdate'
  | 'report'
  | 'faq'
  | 'terms'
  | 'connectUs'
  | 'delete'
  | 'logout';

type MenuItem = {
  key: MenuItemKey;
  label: string;
  icon: string;
};

const MENU_ITEMS: MenuItem[] = [
  { key: 'transactionHistory', label: 'Transaction History', icon: 'history' },
  { key: 'leaderDashboard', label: 'Leader Dashboard', icon: 'crown-outline' },
  { key: 'notifications', label: 'Notifications', icon: 'bell-outline' },
  { key: 'report', label: 'Report', icon: 'flag-outline' },
  { key: 'faq', label: 'FAQ', icon: 'book-open-page-variant-outline' },
  { key: 'terms', label: 'Terms & Conditions', icon: 'file-document-outline' },
  { key: 'connectUs', label: 'Connect Us', icon: 'share-variant-outline' },
  { key: 'delete', label: 'Delete', icon: 'trash-can-outline' },
  { key: 'logout', label: 'Logout', icon: 'logout' },
];

type MenuProps = {
  visible: boolean;
  onClose: () => void;
  onSelect?: (key: MenuItemKey) => void;
};

const Menu: React.FC<MenuProps> = ({ visible, onClose, onSelect }) => {
  const [logoutConfirmVisible, setLogoutConfirmVisible] = useState(false);

  const performLogout = async () => {
    setLogoutConfirmVisible(false);
    try {
      await firebaseSignOut();
      onClose();
    } catch (error: any) {
      Alert.alert('Logout Failed', error?.message ?? 'Please try again.');
    }
  };

  const handlePress = (key: MenuItemKey) => {
    if (key === 'logout') {
      setLogoutConfirmVisible(true);
      return;
    }
    onSelect?.(key);
  };

  return (
    <Modal
      visible={visible}
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.panel}>
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <Pressable
            style={styles.closeBtn}
            onPress={onClose}
            accessibilityRole="button"
            accessibilityLabel="Close menu"
            hitSlop={12}
          >
            <MaterialCommunityIcons
              name="chevron-up"
              size={28}
              color={MENU_COLORS.accent}
            />
          </Pressable>

          <View style={styles.header}>
            <Text style={styles.title}>MENU</Text>
            <View style={styles.ornament}>
              <View style={styles.ornLine} />
              <Text style={styles.ornMiddle}>❦</Text>
              <View style={styles.ornLine} />
            </View>
          </View>

          <View style={styles.list}>
            {MENU_ITEMS.map(item => (
              <Pressable
                key={item.key}
                style={styles.row}
                onPress={() => handlePress(item.key)}
                accessibilityRole="button"
                accessibilityLabel={item.label}
              >
                <View style={styles.iconBox}>
                  <MaterialCommunityIcons
                    name={item.icon}
                    size={22}
                    color={MENU_COLORS.accent}
                  />
                </View>
                <Text style={styles.label} numberOfLines={1}>
                  {item.label}
                </Text>
              </Pressable>
            ))}
          </View>
        </ScrollView>
      </View>

      <ConfirmModal
        visible={logoutConfirmVisible}
        title="LOGOUT"
        message="Are you sure you want to log out?"
        confirmLabel="LOGOUT"
        onConfirm={performLogout}
        onCancel={() => setLogoutConfirmVisible(false)}
      />
    </Modal>
  );
};

export default Menu;
