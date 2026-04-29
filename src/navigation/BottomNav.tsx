import React, { useEffect, useRef, useState } from 'react';
import { Animated, View, Text, Pressable, Alert } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { AuthStackParamList } from '../types/authTypes';
import { colors, palette } from '../theme';
import { styles } from './bottomNavStyles';
import { claimGiftReward } from '../services/giftService';
import RewardClaimedModal from '../components/rewards-screen/RewardClaimedModal';

import { useInterstitialAd } from '../hooks/useInterstitialAd';

type RouteName = keyof AuthStackParamList;

const BOTTOM_BAR_LIFT = 0;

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
  const [giftBusy, setGiftBusy] = useState(false);
  const [giftClaimed, setGiftClaimed] = useState<{ amount: string } | null>(null);
  const { showAd, loaded } = useInterstitialAd();


  const handleGiftPress = async () => {
    if (giftBusy) return;
    try {
      setGiftBusy(true);
      const result = await claimGiftReward();
      setGiftClaimed({ amount: (result.amount || 0).toFixed(10) });
      
      // Trigger Interstitial Ad
      showAd();
    } catch (err: any) {
      Alert.alert('Gift', err?.message || 'Could not claim gift reward.');
    } finally {
      setGiftBusy(false);
    }
  };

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
      if (currentRoute === item.route) {
        return;
      }

      // Trigger Interstitial Ad specifically for Account navigation
      if (item.route === 'Account') {
        if (loaded) {
          showAd();
        }
      }
      onNavigate(item.route);
    } else {
      Alert.alert('YET TO BE IMPLEMENTED');
    }
  };


  return (
    <View
      style={[styles.bottomBarWrap, { paddingBottom: BOTTOM_BAR_LIFT }]}
      pointerEvents="box-none"
    >
      {currentRoute === 'Home' && (
        <>
          <Animated.View
            style={[
              styles.floatingActionPill,
              styles.giftPill,
              {
                bottom: 72 + BOTTOM_BAR_LIFT,
                transform: [{ scale: giftScale }],
              },
            ]}
          >
            <Pressable
              onPress={handleGiftPress}
              disabled={giftBusy}
              android_ripple={{ color: colors.overlay.pressedRipple, borderless: true }}
              style={styles.floatingActionPressable}
            >
              <Text style={styles.floatingActionIcon}>🎁</Text>
            </Pressable>
          </Animated.View>
        </>
      )}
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
                        size={22}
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
      <RewardClaimedModal
        visible={giftClaimed !== null}
        amount={giftClaimed?.amount ?? ''}
        ribbonLabel="GIFT CLAIMED"
        headerLabel="SURPRISE BONUS"
        tagline="Tap the gift anytime to collect more!"
        ctaLabel="COLLECT"
        onClose={() => setGiftClaimed(null)}
      />
    </View>
  );
};
export default BottomNav;
