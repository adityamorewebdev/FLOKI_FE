import React, { useEffect } from 'react';
import AppNavigator from './src/navigation/AppNavigator';
import { configureGoogleSignIn } from './src/services/firebase';
import { GOOGLE_WEB_CLIENT_ID } from './src/utils/constants';

export default function App(): React.JSX.Element {
  useEffect(() => {
    // Configure Google Sign-In on app startup
    configureGoogleSignIn(GOOGLE_WEB_CLIENT_ID);
  }, []);

  return <AppNavigator />;
}
