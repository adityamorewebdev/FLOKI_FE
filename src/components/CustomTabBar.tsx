import React from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import type {BottomTabBarProps} from '@react-navigation/bottom-tabs';
import {tabStyles} from './CustomTabBarStyles';
import {palette} from '../theme';

const ACTIVE_COLOR = palette.tabActiveLabel;
const INACTIVE_COLOR = palette.tabLabel;

// ── Icon Components (drawn with Views to match sourceHome.png assets) ──────

const HomeIcon: React.FC<{active: boolean}> = ({active}) => {
  const c = active ? ACTIVE_COLOR : INACTIVE_COLOR;
  return (
    <View style={icon.wrap}>
      {/* Roof */}
      <View style={[icon.roofLeft,  {borderBottomColor: c}]} />
      <View style={[icon.roofRight, {borderBottomColor: c}]} />
      {/* Body */}
      <View style={[icon.houseBody, {borderColor: c}]}>
        <View style={[icon.door, {borderColor: c, backgroundColor: palette.tabDoor}]} />
      </View>
    </View>
  );
};

const WalletIcon: React.FC<{active: boolean}> = ({active}) => {
  const c = active ? ACTIVE_COLOR : INACTIVE_COLOR;
  return (
    <View style={[icon.walletOuter, {borderColor: c}]}>
      <View style={[icon.walletFlap, {borderColor: c}]} />
      <View style={[icon.walletKnob, {backgroundColor: c}]} />
    </View>
  );
};

const RewardsIcon: React.FC<{active: boolean}> = ({active}) => {
  const c = active ? ACTIVE_COLOR : INACTIVE_COLOR;
  return (
    <View style={icon.wrap}>
      {/* Trophy cup */}
      <View style={[icon.trophyCup, {borderColor: c}]} />
      <View style={[icon.trophyBase, {backgroundColor: c}]} />
      <View style={[icon.trophyStem, {backgroundColor: c}]} />
      <View style={[icon.trophyFoot, {backgroundColor: c}]} />
    </View>
  );
};

const AccountIcon: React.FC<{active: boolean}> = ({active}) => {
  const c = active ? ACTIVE_COLOR : INACTIVE_COLOR;
  return (
    <View style={icon.wrap}>
      <View style={[icon.personHead, {borderColor: c, backgroundColor: 'transparent'}]} />
      <View style={[icon.personBody, {borderColor: c}]} />
    </View>
  );
};

// ─────────────────────────────────────────────────────────────────────────────

type TabDef = {name: string; label: string};

const TABS: TabDef[] = [
  {name: 'Home',    label: 'Home'},
  {name: 'Wallet',  label: 'Wallet'},
  {name: 'Games',   label: 'Games'},
  {name: 'Rewards', label: 'Rewards'},
  {name: 'Account', label: 'Account'},
];

const renderIcon = (name: string, active: boolean) => {
  switch (name) {
    case 'Home':    return <HomeIcon    active={active} />;
    case 'Wallet':  return <WalletIcon  active={active} />;
    case 'Rewards': return <RewardsIcon active={active} />;
    case 'Account': return <AccountIcon active={active} />;
    default:        return null;
  }
};

const CustomTabBar: React.FC<BottomTabBarProps> = ({state, navigation}) => {
  return (
    <View style={tabStyles.shell}>
      <View style={tabStyles.rail}>
        {TABS.map((tab, index) => {
          const isActive = state.index === index;
          const isCenter = tab.name === 'Games';

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: state.routes[index]?.key,
              canPreventDefault: true,
            });
            if (!isActive && !event.defaultPrevented) {
              navigation.navigate(tab.name);
            }
          };

          if (isCenter) {
            return (
              <Pressable
                key={tab.name}
                onPress={onPress}
                style={tabStyles.centerTabItem}>
                {/* Elevated viking medallion */}
                <View style={tabStyles.centerCircleOuter}>
                  <View style={tabStyles.centerCircleInner}>
                    <Image
                      source={require('../assets/images/floki-logo.png')}
                      style={tabStyles.centerLogo}
                      resizeMode="contain"
                    />
                  </View>
                </View>
                <Text style={[tabStyles.label, isActive && tabStyles.activeLabel]}>
                  {tab.label}
                </Text>
              </Pressable>
            );
          }

          return (
            <Pressable key={tab.name} onPress={onPress} style={tabStyles.tabItem}>
              <View
                style={[
                  tabStyles.iconWrap,
                  isActive && tabStyles.iconWrapActive,
                ]}>
                {renderIcon(tab.name, isActive)}
              </View>
              <Text style={[tabStyles.label, isActive && tabStyles.activeLabel]}>
                {tab.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
};

// ── Small icon shapes ─────────────────────────────────────────────────────────
const icon = StyleSheet.create({
  wrap: {
    width: 26,
    height: 26,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Home – rooftop triangle + body rectangle
  roofLeft: {
    position: 'absolute',
    top: 0,
    left: 2,
    width: 0,
    height: 0,
    borderStyle: 'solid',
    borderLeftWidth: 11,
    borderRightWidth: 0,
    borderBottomWidth: 10,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: palette.tabLabel,
  },
  roofRight: {
    position: 'absolute',
    top: 0,
    right: 2,
    width: 0,
    height: 0,
    borderStyle: 'solid',
    borderRightWidth: 11,
    borderLeftWidth: 0,
    borderBottomWidth: 10,
    borderRightColor: 'transparent',
    borderLeftColor: 'transparent',
    borderBottomColor: palette.tabLabel,
  },
  houseBody: {
    position: 'absolute',
    bottom: 1,
    left: 3,
    right: 3,
    height: 14,
    borderWidth: 2,
    borderRadius: 2,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  door: {
    width: 6,
    height: 8,
    borderWidth: 1.5,
    borderRadius: 1,
    marginBottom: -1,
  },

  // Wallet
  walletOuter: {
    width: 22,
    height: 16,
    borderWidth: 2,
    borderRadius: 4,
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'flex-end',
    paddingRight: 3,
  },
  walletFlap: {
    position: 'absolute',
    top: -2,
    left: 2,
    right: 2,
    height: 5,
    borderTopWidth: 2,
    borderLeftWidth: 2,
    borderRightWidth: 2,
    borderTopLeftRadius: 3,
    borderTopRightRadius: 3,
  },
  walletKnob: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
  },

  // Trophy
  trophyCup: {
    position: 'absolute',
    top: 0,
    width: 16,
    height: 12,
    borderWidth: 2,
    borderBottomLeftRadius: 6,
    borderBottomRightRadius: 6,
    borderTopLeftRadius: 3,
    borderTopRightRadius: 3,
  },
  trophyBase: {
    position: 'absolute',
    bottom: 1,
    width: 14,
    height: 3,
    borderRadius: 1,
  },
  trophyStem: {
    position: 'absolute',
    bottom: 4,
    width: 3,
    height: 5,
  },
  trophyFoot: {
    position: 'absolute',
    bottom: 0,
    width: 16,
    height: 2,
    borderRadius: 1,
  },

  // Account – head circle + shoulders arc
  personHead: {
    position: 'absolute',
    top: 0,
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 2,
  },
  personBody: {
    position: 'absolute',
    bottom: 1,
    width: 18,
    height: 10,
    borderTopLeftRadius: 9,
    borderTopRightRadius: 9,
    borderWidth: 2,
    borderBottomWidth: 0,
  },
});

export default CustomTabBar;
