/**
 * AppNavigator
 * Main navigation stack for the app.
 * Flow: Splash (3s) → Login → Register
 */

import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../types/authTypes';
import SplashScreen from '../screens/splash/Splash';
import LoginScreen from '../screens/Auth/LoginScreen';
import RegisterScreen from '../screens/Auth/RegisterScreen';
import { configureGoogleSignIn } from '../services/firebase';
import { GOOGLE_WEB_CLIENT_ID } from '../utils/constants';

const Stack = createNativeStackNavigator<AuthStackParamList>();

const AppNavigator: React.FC = () => {
  useEffect(() => {
    // Configure Google Sign-In once on app start
    configureGoogleSignIn(GOOGLE_WEB_CLIENT_ID);
  }, []);

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{
          headerShown: false,
          animation: 'fade',
          contentStyle: { backgroundColor: '#0F0F23' },
        }}
      >
        <Stack.Screen
          name="Splash"
          component={SplashScreen}
          options={{ animation: 'none' }}
        />
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ animation: 'slide_from_right' }}
        />
        <Stack.Screen
          name="Register"
          component={RegisterScreen}
          options={{ animation: 'slide_from_right' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
