/**
 * AppNavigator
 * Main navigation stack for the app.
 * Flow: Splash (3s) → Login → Register
 */

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../types/authTypes';
import RewardsScreen from '../screens/rewards-screen/RewardsScreen';

const Stack = createNativeStackNavigator<AuthStackParamList>();

const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Rewards"
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: '#0F0F23' },
        }}
      >
        <Stack.Screen name="Rewards" component={RewardsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
