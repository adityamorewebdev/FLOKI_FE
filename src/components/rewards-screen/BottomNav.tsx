import React, { useState } from 'react';
import { View, Text, Pressable, Alert } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../types/authTypes';
import { styles } from './styles';

type NavProp = NativeStackNavigationProp<AuthStackParamList>;

const items: Array<{
  label: string;
  icon: string;
  color: string;
  route?: keyof AuthStackParamList;
}> = [
  { label: 'Home', icon: 'home', color: '#F4EBDC' },
  { label: 'Wallet', icon: 'wallet', color: '#F1B84A' },
  { label: 'Games', icon: 'gamepad-variant', color: '#E8622C' },
  { label: 'Reward', icon: 'trophy', color: '#F4CA6A', route: 'Rewards' },
  { label: 'Payment', icon: 'credit-card', color: '#4FA3D1' },
  { label: 'Account', icon: 'account', color: '#E89A45' },
];

const BottomNav = () => {
  const [activeLabel, setActiveLabel] = useState<string>('Reward');
  const navigation = useNavigation<NavProp>();

  const handlePress = (item: (typeof items)[number]) => {
    setActiveLabel(item.label);
    if (item.route) {
      navigation.navigate(item.route);
    } else {
      Alert.alert('YET TO BE IMPLEMENTED');
    }
  };

  return (
    <View style={styles.bottomBarWrap}>
      <View style={styles.bottomBarBorderTop} />
      <View style={styles.bottomBar}>
        <View style={styles.bottomBarOrnamentLeft} />
        <View style={styles.bottomBarOrnamentRight} />
        {items.map((item) => {
          const isActive = activeLabel === item.label;

          return (
            <Pressable
              key={item.label}
              onPress={() => handlePress(item)}
              android_ripple={{ color: 'rgba(244,202,106,0.25)', borderless: true }}
              style={({ pressed }) => [
                styles.navItem,
                isActive && styles.activeNavItem,
                pressed && { opacity: 0.75 },
              ]}
            >
              {isActive ? (
                <>
                  <View style={styles.activeHaloOuter}>
                    <View style={styles.activeHaloInner}>
                      <MaterialCommunityIcons
                        name={item.icon}
                        size={26}
                        color={item.color}
                        style={styles.activeIcon}
                      />
                    </View>
                  </View>
                  <Text style={styles.activeLabel}>{item.label}</Text>
                </>
              ) : (
                <>
                  <MaterialCommunityIcons
                    name={item.icon}
                    size={26}
                    color={item.color}
                    style={styles.navIcon}
                  />
                  <Text style={styles.navLabel}>{item.label}</Text>
                </>
              )}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
};

export default BottomNav;
