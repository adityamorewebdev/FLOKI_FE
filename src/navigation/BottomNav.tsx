import React, { useEffect, useRef } from 'react';
import { Animated, View, Text, Pressable, Alert } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { AuthStackParamList } from '../types/authTypes';
import { colors, palette } from '../theme';
import { styles } from './bottomNavStyles';

type RouteName = keyof AuthStackParamList;

type Props = {
  currentRoute?: string;
  onNavigate: (route: RouteName) => void;
};

const items: Array<{
  label: string;
  icon: string;
  color: string;
  route?: RouteName;
}> = [
  { label: 'Home', icon: 'home', color: palette.cream, route: 'Home' },
  { label: 'Wallet', icon: 'wallet', color: palette.walletIcon, route: 'Wallet' },
  { label: 'Reward', icon: 'trophy', color: palette.gold, route: 'Rewards' },
  { label: 'Account', icon: 'account', color: palette.tangerine, route: 'Account' },
];

const BottomNav: React.FC<Props> = ({ currentRoute, onNavigate }) => {
  const boostScale = useRef(new Animated.Value(1)).current;
  const giftScale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const loopAnim = (anim: Animated.Value) => {
      Animated.loop(
        Animated.sequence([
          Animated.timing(anim, { toValue: 1.08, duration: 750, useNativeDriver: true }),
          Animated.timing(anim, { toValue: 1.0, duration: 750, useNativeDriver: true }),
        ]),
      ).start();
    };

    loopAnim(boostScale);
    loopAnim(giftScale);
  }, [boostScale, giftScale]);

  const handlePress = (item: (typeof items)[number]) => {
    if (item.route) {
      onNavigate(item.route);
    } else {
      Alert.alert('YET TO BE IMPLEMENTED');
    }
  };

  return (
    <View style={styles.bottomBarWrap} pointerEvents="box-none">
      {currentRoute === 'Home' && (
        <>
          <Animated.View style={[styles.floatingActionPill, styles.boostPill, { transform: [{ scale: boostScale }] }]}>
            <Pressable
              onPress={() => Alert.alert('Boost action')}
              android_ripple={{ color: colors.overlay.pressedRipple, borderless: true }}
              style={styles.floatingActionPressable}
            >
              <Text style={styles.floatingActionIcon}>🚀</Text>
            </Pressable>
          </Animated.View>
          <Animated.View style={[styles.floatingActionPill, styles.giftPill, { transform: [{ scale: giftScale }] }]}>
            <Pressable
              onPress={() => Alert.alert('Gift action')}
              android_ripple={{ color: colors.overlay.pressedRipple, borderless: true }}
              style={styles.floatingActionPressable}
            >
              <Text style={styles.floatingActionIcon}>🎁</Text>
            </Pressable>
          </Animated.View>
        </>
      )}
      <View style={styles.bottomBarBorderTop} />
      <View style={styles.bottomBar}>
        <View style={styles.bottomBarOrnamentLeft} />
        <View style={styles.bottomBarOrnamentRight} />
        {items.map((item) => {
          const isActive = item.route
            ? currentRoute === item.route
            : false;

          return (
            <Pressable
              key={item.label}
              onPress={() => handlePress(item)}
              android_ripple={{ color: colors.overlay.goldRipple, borderless: true }}
              style={({ pressed }) => [
                styles.navItem,
                isActive && styles.activeNavItem,
                pressed && styles.navPressed,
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
