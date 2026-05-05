import React, { useState } from 'react';
import { Alert, Pressable, ScrollView, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { MENU_COLORS, styles } from './MenuStyles';
import ConfirmModal from '../common/ConfirmModal';
import { firebaseSignOut } from '../../services/firebase';
import { isMenuInfoSection } from '../menu/MenuInfoContent';
import { AuthStackParamList } from '../../types/authTypes';
import { deactivateAccount, recordLogout } from '../../services/authService';

type MenuItemKey =
  | 'about'
  | 'transactionHistory'
  | 'leaderDashboard'
  | 'referral'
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
  { key: 'referral', label: 'Referral', icon: 'account-multiple-plus-outline' },
  { key: 'notifications', label: 'Notifications', icon: 'bell-outline' },
  { key: 'report', label: 'Report', icon: 'flag-outline' },
  { key: 'faq', label: 'FAQ', icon: 'book-open-page-variant-outline' },
  { key: 'terms', label: 'Terms & Conditions', icon: 'file-document-outline' },
  { key: 'about', label: 'About Us', icon: 'information-outline' },
  { key: 'otherApps', label: 'Other Apps', icon: 'apps' },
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
  const navigation =
    useNavigation<NativeStackNavigationProp<AuthStackParamList>>();
  const [logoutConfirmVisible, setLogoutConfirmVisible] = useState(false);
  const [deleteConfirmVisible, setDeleteConfirmVisible] = useState(false);

  const performLogout = async () => {
    setLogoutConfirmVisible(false);
    try {
      try {
        await recordLogout();
      } catch {
        // Logout metadata is best-effort only.
      }
      await firebaseSignOut();
      onClose();
    } catch (error: any) {
      Alert.alert('Logout Failed', error?.message ?? 'Please try again.');
    }
  };

  const performDeleteAccount = async () => {
    setDeleteConfirmVisible(false);
    try {
      await deactivateAccount();
      await firebaseSignOut();
      onClose();
      Alert.alert('Account Deleted', 'Your account has been deactivated. You will no longer be able to log in.');
    } catch (error: any) {
      Alert.alert('Action Failed', error?.message ?? 'Could not deactivate account. Please try again.');
    }
  };

  const handlePress = (key: MenuItemKey) => {
    if (key === 'logout') {
      setLogoutConfirmVisible(true);
      return;
    }
    if (key === 'delete') {
      setDeleteConfirmVisible(true);
      return;
    }
    if (isMenuInfoSection(key)) {
      navigation.navigate('Menu', { section: key });
      return;
    }
    onSelect?.(key);
  };

  const modalNodes = (
    <>
      <ConfirmModal
        visible={logoutConfirmVisible}
        title="LOGOUT"
        message="Are you sure you want to log out?"
        confirmLabel="LOGOUT"
        onConfirm={performLogout}
        onCancel={() => setLogoutConfirmVisible(false)}
      />
      <ConfirmModal
        visible={deleteConfirmVisible}
        title="DELETE ACCOUNT"
        message="Do you really want to delete your account? This action will deactivate your account and you won't be able to log in again."
        confirmLabel="DELETE"
        onConfirm={performDeleteAccount}
        onCancel={() => setDeleteConfirmVisible(false)}
      />
    </>
  );

  if (!visible) {
    return modalNodes;
  }

  return (
    <View style={styles.panel}>
      <View style={styles.header}>
        <Text style={styles.title}>MENU</Text>
        <View style={styles.ornament}>
          <View style={styles.ornLine} />
          <Text style={styles.ornMiddle}>❦</Text>
          <View style={styles.ornLine} />
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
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

      {modalNodes}
    </View>
  );
};

export default Menu;
