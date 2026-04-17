/**
 * AppNavigator
 * Auth-state-driven root navigator.
 *
 * - While Firebase is resolving the initial auth state (and the splash animation
 *   is playing), we render <Splash />.
 * - Once both are done, we mount either the Auth stack or the Main stack based
 *   on whether a Firebase user is present. Sign-in and sign-out automatically
 *   swap the stack because `user` updates via onAuthStateChanged — screens no
 *   longer need to call navigation.replace('Home') themselves.
 */

import React, { useEffect, useState } from 'react';
import {
  NavigationContainer,
  useNavigationContainerRef,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import auth, { FirebaseAuthTypes } from '@react-native-firebase/auth';
import { AuthStackParamList } from '../types/authTypes';
import RewardsScreen from '../screens/rewards-screen/RewardsScreen';
import HomeScreen from '../screens/home/HomeScreen';
import WalletScreen from '../screens/wallet/WalletScreen';
import AccountScreen from '../screens/account/AccountScreen';
import MenuScreen from '../screens/menu/MenuScreen';
import Splash from '../screens/splash/Splash';
import LoginScreen from '../screens/Auth/LoginScreen';
import RegisterScreen from '../screens/Auth/RegisterScreen';
import BottomNav from './BottomNav';
import ScreenBackground from '../components/common/ScreenBackground';

const Stack = createNativeStackNavigator<AuthStackParamList>();

const MAIN_ROUTES = ['Home', 'Wallet', 'Rewards', 'Account'];

const AuthStack: React.FC = () => (
  <Stack.Navigator
    initialRouteName="Login"
    screenOptions={{
      headerShown: false,
      contentStyle: { backgroundColor: 'transparent' },
    }}
  >
    <Stack.Screen name="Login" component={LoginScreen} />
    <Stack.Screen name="Register" component={RegisterScreen} />
  </Stack.Navigator>
);

const MainStack: React.FC = () => (
  <Stack.Navigator
    initialRouteName="Home"
    screenOptions={{
      headerShown: false,
      contentStyle: { backgroundColor: 'transparent' },
    }}
  >
    <Stack.Screen name="Home" component={HomeScreen} />
    <Stack.Screen name="Wallet" component={WalletScreen} />
    <Stack.Screen name="Rewards" component={RewardsScreen} />
    <Stack.Screen name="Account" component={AccountScreen} />
    <Stack.Screen name="Menu" component={MenuScreen} />
  </Stack.Navigator>
);

const AppNavigator: React.FC = () => {
  const navRef = useNavigationContainerRef<AuthStackParamList>();
  const [routeName, setRouteName] = useState<string | undefined>(undefined);

  const [user, setUser] = useState<FirebaseAuthTypes.User | null>(null);
  const [authResolved, setAuthResolved] = useState(false);
  const [splashDone, setSplashDone] = useState(false);

  useEffect(() => {
    const unsubscribe = auth().onAuthStateChanged(nextUser => {
      setUser(nextUser);
      setAuthResolved(true);
    });
    return unsubscribe;
  }, []);

  const bootstrapping = !authResolved || !splashDone;
  const showBottomNav =
    !bootstrapping && !!user && !!routeName && MAIN_ROUTES.includes(routeName);

  if (bootstrapping) {
    return (
      <ScreenBackground>
        <Splash onComplete={() => setSplashDone(true)} />
      </ScreenBackground>
    );
  }

  return (
    <NavigationContainer
      ref={navRef}
      onReady={() => setRouteName(navRef.getCurrentRoute()?.name)}
      onStateChange={() => setRouteName(navRef.getCurrentRoute()?.name)}
    >
      <ScreenBackground>
        {user ? <MainStack /> : <AuthStack />}
        {showBottomNav && (
          <BottomNav
            currentRoute={routeName}
            onNavigate={route => navRef.navigate(route as never)}
          />
        )}
      </ScreenBackground>
    </NavigationContainer>
  );
};

export default AppNavigator;
