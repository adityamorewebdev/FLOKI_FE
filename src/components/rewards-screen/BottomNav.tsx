import React from 'react';
import { View, Text } from 'react-native';
import { styles } from './styles';

const items = [
  { label: 'Home', icon: '⌂' },
  { label: 'Wallet', icon: '▭' },
  { label: 'Games', icon: '✣' },
  { label: 'Reward', icon: '🏆', active: true },
  { label: 'Payment', icon: '▤' },
  { label: 'Account', icon: '●' },
];

const BottomNav = () => {
  return (
    <View style={styles.bottomBarWrap}>
      <View style={styles.bottomBar}>
        {items.map((item) => (
          <View key={item.label} style={styles.navItem}>
            {item.active ? (
              <View style={styles.activeCircle}>
                <Text style={styles.activeIcon}>{item.icon}</Text>
              </View>
            ) : (
              <>
                <Text style={styles.navIcon}>{item.icon}</Text>
                <Text style={styles.navLabel}>{item.label}</Text>
              </>
            )}

            {item.active ? <Text style={styles.activeLabel}>{item.label}</Text> : null}
          </View>
        ))}
      </View>
    </View>
  );
};

export default BottomNav;