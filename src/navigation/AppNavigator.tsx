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

import React, { useEffect, useRef, useState } from 'react';
import {
  NavigationContainer,
  StackActions,
  useNavigationContainerRef,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import auth, { FirebaseAuthTypes } from '@react-native-firebase/auth';
import { AppSettings, AuthStackParamList, UserData } from '../types/authTypes';
import {
  acceptTerms,
  clearSessionUser,
  getAuthTransitionPending,
  getCurrentSessionUser,
  subscribeToAuthTransition,
  subscribeToSessionUser,
  verifyCurrentUser,
} from '../services/authService';
import { firebaseSignOut } from '../services/firebase';
import {
  fetchAppSettings,
  getCachedAppSettings,
} from '../services/appSettingsService';
import RewardsScreen from '../screens/rewards-screen/RewardsScreen';
import HomeScreen from '../screens/home/HomeScreen';
import WalletScreen from '../screens/wallet/WalletScreen';
import AccountScreen from '../screens/account/AccountScreen';
import MenuScreen from '../screens/menu/MenuScreen';
import Splash from '../screens/splash/Splash';
import LoginScreen from '../screens/Auth/LoginScreen';
import RegisterScreen from '../screens/Auth/RegisterScreen';
import BannedScreen from '../screens/Auth/BannedScreen';
import BottomNav from './BottomNav';
import ScreenBackground from '../components/common/ScreenBackground';
import TermsConfirmationModal from '../components/common/TermsConfirmationModal';
import ForegroundNotificationBanner from '../components/common/ForegroundNotificationBanner';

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

const BannedStack: React.FC = () => (
  <Stack.Navigator
    initialRouteName="Banned"
    screenOptions={{
      headerShown: false,
      contentStyle: { backgroundColor: 'transparent' },
    }}
  >
    <Stack.Screen name="Banned" component={BannedScreen} />
  </Stack.Navigator>
);

const AppNavigator: React.FC = () => {
  const navRef = useNavigationContainerRef<AuthStackParamList>();
  const [routeName, setRouteName] = useState<string | undefined>(undefined);

  const [user, setUser] = useState<FirebaseAuthTypes.User | null>(null);
  const [sessionUser, setSessionUser] = useState<UserData | null>(getCurrentSessionUser());
  const [appSettings, setAppSettings] = useState<AppSettings | null>(getCachedAppSettings());
  const [authTransitionPending, setAuthTransitionPending] = useState<boolean>(
    getAuthTransitionPending(),
  );
  const [authResolved, setAuthResolved] = useState(false);
  const [splashDone, setSplashDone] = useState(false);
  const [sessionChecked, setSessionChecked] = useState(true);
  const [termsBusy, setTermsBusy] = useState(false);
  const initialAuthPendingRef = useRef(true);

  useEffect(() => subscribeToSessionUser(setSessionUser), []);

  useEffect(() => subscribeToAuthTransition(setAuthTransitionPending), []);

  useEffect(() => {
    if (!user) {
      setAppSettings(getCachedAppSettings());
      return;
    }

    const cached = getCachedAppSettings();
    if (cached) {
      setAppSettings(cached);
      return;
    }

    fetchAppSettings()
      .then(setAppSettings)
      .catch(() => {
        // App can continue with fallback content if settings fetch fails.
      });
  }, [user]);

  useEffect(() => {
    const unsubscribe = auth().onAuthStateChanged(nextUser => {
      const isInitialResolve = initialAuthPendingRef.current;
      initialAuthPendingRef.current = false;
      setUser(nextUser);
      if (!nextUser) {
        clearSessionUser();
      }
      setAuthResolved(true);
      setSessionChecked(!(isInitialResolve && !!nextUser));
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (sessionChecked || !user) return;

    let cancelled = false;

    (async () => {
      const result = await verifyCurrentUser();
      if (cancelled) return;

      if (result.kind === 'valid' && result.user?.status === 'deactivated') {
        try {
          await firebaseSignOut();
          return;
        } catch {
          // fall through and keep the session guarded until a later retry
        }
      }

      if (result.kind === 'invalid') {
        try {
          await firebaseSignOut();
          return;
        } catch {
          // fall through and let future protected requests surface the issue
        }
      }

      setSessionChecked(true);
    })();

    return () => {
      cancelled = true;
    };
  }, [sessionChecked, user]);

  const bootstrapping = !authResolved || !splashDone || (!!user && !sessionChecked);
  const canEnterApp =
    !!user &&
    !!sessionUser &&
    sessionChecked &&
    !authTransitionPending &&
    sessionUser?.status !== 'deactivated';
  const isBanned = !!sessionUser?.isBanned;
  const mustConfirmTerms =
    canEnterApp &&
    !isBanned &&
    Boolean(sessionUser?.termsConfirmationRequired) &&
    Boolean(appSettings?.terms);
  const showBottomNav =
    !bootstrapping &&
    canEnterApp &&
    !isBanned &&
    !!routeName &&
    MAIN_ROUTES.includes(routeName);

  if (bootstrapping) {
    return (
      <ScreenBackground showFloatingElements={false}>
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
      <ScreenBackground showFloatingElements={canEnterApp || isBanned}>
        {!canEnterApp ? <AuthStack /> : isBanned ? <BannedStack /> : <MainStack />}
        {showBottomNav && (
          <BottomNav
            currentRoute={routeName}
            onNavigate={route => {
              if (routeName === route || !navRef.isReady()) {
                return;
              }

              const state = navRef.getRootState();
              const routeExists = state?.routes?.some(item => item.name === route);

              if (routeExists) {
                navRef.dispatch(StackActions.popTo(route));
                return;
              }

              navRef.navigate(route as never);
            }}
          />
        )}
        <ForegroundNotificationBanner />
        <TermsConfirmationModal
          visible={mustConfirmTerms}
          terms={appSettings?.terms || null}
          about={appSettings?.about || null}
          busy={termsBusy}
          onConfirm={async () => {
            try {
              setTermsBusy(true);
              await acceptTerms();
            } finally {
              setTermsBusy(false);
            }
          }}
        />
      </ScreenBackground>
    </NavigationContainer>
  );
};

export default AppNavigator;
