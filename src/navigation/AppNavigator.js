import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import WelcomeScreen from '../screens/WelcomeScreen';
import UserDetails from '../screens/UserDetails';
import NaamSelection from '../screens/NaamSelection';
import Home from '../screens/Home';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Home" component={Home} />

      <Stack.Screen name="Welcome" component={WelcomeScreen} />
      <Stack.Screen name="UserDetails" component={UserDetails} />
      <Stack.Screen name="NaamSelection" component={NaamSelection} />
    </Stack.Navigator>
  );
}