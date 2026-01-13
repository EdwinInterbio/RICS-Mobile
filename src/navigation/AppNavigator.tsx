import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Home from '../screens/Home/Home';
import Settings from '../screens/Settings/Settings';
import Liveness from '../screens/Liveness/Liveness';
import Result from '../screens/Result/Result';

export type RootStackParamList = {
  Home: undefined;
  Settings: undefined;
  Liveness: undefined;
  Result: {
    data: any;
  };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false, title: '' }}>
      <Stack.Screen name="Home" component={Home} />
      <Stack.Screen
        name="Settings"
        component={Settings}
        options={{
          headerShown: true,
          title: 'Settings',
        }}
      />
      <Stack.Screen
        name="Liveness"
        component={Liveness}
        options={{
          headerShown: true,
          title: 'Passive Liveness',
        }}
      />
      <Stack.Screen name="Result" component={Result} />
    </Stack.Navigator>
  );
};

export default AppNavigator;
