import React from 'react';
import { Text, View } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { premiumColors } from '../../../theme';
import MenuInfoCTA from '../MenuInfoCTA';
import { styles } from '../MenuInfoContent.styles';
import MenuInfoHeader from '../MenuInfoHeader';
import MenuInfoHero from '../MenuInfoHero';

type Props = {
  onClose: () => void;
};

// const NOTIFICATION_ITEMS = [
//   {
//     icon: 'shield-bell-outline',
//     title: 'Security alerts',
//     body: 'Get notified when sign-ins, account changes, or important protection updates need attention.',
//   },
//   {
//     icon: 'timer-sand',
//     title: 'Mining reminders',
//     body: 'Keep track of active cycles, reward syncs, and boost timing without checking manually.',
//   },
// ];

const NotificationMenuContent: React.FC<Props> = ({ onClose }) => (
  <>
    <MenuInfoHeader
      title="Notifications"
      subtitle="Choose what deserves your attention while your mining keeps moving."
      onClose={onClose}
    />
    <MenuInfoHero icon="bell-ring-outline" />
    {/* <View style={styles.section}>
      {NOTIFICATION_ITEMS.map(item => (
        <View key={item.title} style={styles.itemCard}>
          <View style={styles.itemIcon}>
            <MaterialCommunityIcons
              name={item.icon}
              size={20}
              color={premiumColors.goldLight}
            />
          </View>
          <View style={styles.itemCopy}>
            <Text style={styles.itemTitle}>{item.title}</Text>
            <Text style={styles.itemBody}>{item.body}</Text>
          </View>
        </View>
      ))}
    </View> */}
    <MenuInfoCTA label="Read All" onPress={onClose} />
  </>
);

export default NotificationMenuContent;
