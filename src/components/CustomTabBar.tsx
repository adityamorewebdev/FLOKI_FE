import React from 'react';
import {Image, Pressable, Text, View} from 'react-native';
import type {BottomTabBarProps} from '@react-navigation/bottom-tabs';
import {tabStyles, iconStyles as icon} from './CustomTabBarStyles';
import {palette} from '../theme';

const ACTIVE_COLOR = palette.tabActiveLabel;
const INACTIVE_COLOR = palette.tabLabel;

// ── Icon Components (drawn with Views to match sourceHome.png assets) ──────

const HomeIcon: React.FC<{ active: boolean }> = ({ active }) => {
  const c = active ? ACTIVE_COLOR : INACTIVE_COLOR;
  return (
    <View style={icon.wrap}>
      <View style={[icon.roofLeft,  {borderBottomColor: c}]} />
      <View style={[icon.roofRight, {borderBottomColor: c}]} />
      <View style={[icon.houseBody, {borderColor: c}]}>
        <View style={[icon.door, {borderColor: c, backgroundColor: palette.tabDoor}]} />
      </View>
    </View>
  );
};

const WalletIcon: React.FC<{ active: boolean }> = ({ active }) => {
  const c = active ? ACTIVE_COLOR : INACTIVE_COLOR;
  return (
    <View style={[icon.walletOuter, { borderColor: c }]}>
      <View style={[icon.walletFlap, { borderColor: c }]} />
      <View style={[icon.walletKnob, { backgroundColor: c }]} />
    </View>
  );
};

const RewardsIcon: React.FC<{ active: boolean }> = ({ active }) => {
  const c = active ? ACTIVE_COLOR : INACTIVE_COLOR;
  return (
    <View style={icon.wrap}>
      <View style={[icon.trophyCup, {borderColor: c}]} />
      <View style={[icon.trophyBase, {backgroundColor: c}]} />
      <View style={[icon.trophyStem, {backgroundColor: c}]} />
      <View style={[icon.trophyFoot, {backgroundColor: c}]} />
    </View>
  );
};

const AccountIcon: React.FC<{ active: boolean }> = ({ active }) => {
  const c = active ? ACTIVE_COLOR : INACTIVE_COLOR;
  return (
    <View style={icon.wrap}>
      <View style={[icon.personHead, {borderColor: c}]} />
      <View style={[icon.personBody, {borderColor: c}]} />
    </View>
  );
};

// ─────────────────────────────────────────────────────────────────────────────

type TabDef = { name: string; label: string };

const TABS: TabDef[] = [
  { name: 'Home', label: 'Home' },
  { name: 'Wallet', label: 'Wallet' },
  { name: 'Rewards', label: 'Rewards' },
  { name: 'Account', label: 'Account' },
];

const renderIcon = (name: string, active: boolean) => {
  switch (name) {
    case 'Home': return <HomeIcon active={active} />;
    case 'Wallet': return <WalletIcon active={active} />;
    case 'Rewards': return <RewardsIcon active={active} />;
    case 'Account': return <AccountIcon active={active} />;
    default: return null;
  }
};

const CustomTabBar: React.FC<BottomTabBarProps> = ({ state, navigation }) => {
  return (
    <View style={tabStyles.shell}>
      <View style={tabStyles.rail}>
        {TABS.map((tab, index) => {
          const isActive = state.index === index;
          const isCenter = tab.name === 'Rewards';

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

export default CustomTabBar;
