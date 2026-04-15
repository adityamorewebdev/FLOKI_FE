/**
 * AppNavigator
 * Main navigation stack for the app.
 * Renders a persistent BottomNav across all main screens.
 */

import React, { useState } from 'react';
import {
  NavigationContainer,
  useNavigationContainerRef,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../types/authTypes';
import RewardsScreen from '../screens/rewards-screen/RewardsScreen';
import HomeScreen from '../screens/home/HomeScreen';
import WalletScreen from '../screens/wallet/WalletScreen';
import GamesScreen from '../screens/games/GamesScreen';
import AccountScreen from '../screens/account/AccountScreen';
import BottomNav from './BottomNav';
import ScreenBackground from '../components/common/ScreenBackground';

const Stack = createNativeStackNavigator<AuthStackParamList>();

const SCREENS_WITHOUT_BOTTOM_NAV = ['Splash', 'Login', 'Register'];

const AppNavigator: React.FC = () => {
  const navRef = useNavigationContainerRef<AuthStackParamList>();
  const [routeName, setRouteName] = useState<string | undefined>(undefined);

  const showBottomNav =
    !!routeName && !SCREENS_WITHOUT_BOTTOM_NAV.includes(routeName);

  return (
    <NavigationContainer
      ref={navRef}
      onReady={() => setRouteName(navRef.getCurrentRoute()?.name)}
      onStateChange={() => setRouteName(navRef.getCurrentRoute()?.name)}
    >
      <ScreenBackground>
        <Stack.Navigator
          initialRouteName="Home"
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: 'transparent' },
          }}
        >
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="Wallet" component={WalletScreen} />
          <Stack.Screen name="Games" component={GamesScreen} />
          <Stack.Screen name="Rewards" component={RewardsScreen} />
          <Stack.Screen name="Account" component={AccountScreen} />
        </Stack.Navigator>
        {showBottomNav && (
          <BottomNav
            currentRoute={routeName}
            onNavigate={(route) => navRef.navigate(route as never)}
          />
        )}
      </ScreenBackground>
    </NavigationContainer>
  );
};

export default AppNavigator;
