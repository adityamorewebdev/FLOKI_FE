import React, { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './src/navigation/AppNavigator';
import { configureGoogleSignIn } from './src/services/firebase';
import { GOOGLE_WEB_CLIENT_ID } from './src/utils/constants';

import mobileAds from 'react-native-google-mobile-ads';

export default function App(): React.JSX.Element {
  useEffect(() => {
    // Configure Google Sign-In on app startup
    configureGoogleSignIn(GOOGLE_WEB_CLIENT_ID);

    // Initialize Mobile Ads
    mobileAds()
      .initialize()
      .then(adapterStatuses => {
        console.log('Mobile Ads Initialized:', adapterStatuses);
      });
  }, []);


  return (
    <SafeAreaProvider>
      <AppNavigator />
    </SafeAreaProvider>
  );
}
