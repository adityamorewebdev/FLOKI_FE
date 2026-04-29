import React, { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './src/navigation/AppNavigator';
import { configureGoogleSignIn } from './src/services/firebase';
import { GOOGLE_WEB_CLIENT_ID } from './src/utils/constants';
import { initializeNotifications } from './src/services/notificationService';

import mobileAds from 'react-native-google-mobile-ads';

export default function App(): React.JSX.Element {
  useEffect(() => {
    // Configure Google Sign-In on app startup
    configureGoogleSignIn(GOOGLE_WEB_CLIENT_ID);

    // Initialize Mobile Ads
    mobileAds().initialize();

    let cleanup: (() => void) | undefined;

    initializeNotifications()
      .then((unsubscribe) => {
        cleanup = unsubscribe;
      })
      .catch(() => {
        // Notification bootstrap is best-effort.
      });

    return () => {
      cleanup?.();
    };
  }, []);


  return (
    <SafeAreaProvider>
      <AppNavigator />
    </SafeAreaProvider>
  );
}
