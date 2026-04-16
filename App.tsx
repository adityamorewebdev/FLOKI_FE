import React from 'react';
import AppNavigator from './src/navigation/AppNavigator';
import { configureGoogleSignIn } from './src/services/firebase';
import { GOOGLE_WEB_CLIENT_ID } from './src/utils/constants';

configureGoogleSignIn(GOOGLE_WEB_CLIENT_ID);

export default function App(): React.JSX.Element {
  return <AppNavigator />;
}
