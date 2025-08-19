import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { DiscoveryScreen } from './screens/DiscoveryScreen';
import { ChatScreen } from './screens/ChatScreen';
import { VideoCallScreen } from './screens/VideoCallScreen';
import { VideoProfileScreen } from './screens/VideoProfileScreen';
import LocationTracker from './screens/LocationTracker';
import PushNotificationService from './services/PushNotificationService';
import InAppPurchase from './services/InAppPurchase';

const Stack = createStackNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <PushNotificationService />
      <InAppPurchase />
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen name="Discover" component={DiscoveryScreen} />
          <Stack.Screen name="Chat" component={ChatScreen} />
          <Stack.Screen name="VideoCall" component={VideoCallScreen} />
          <Stack.Screen name="VideoProfile" component={VideoProfileScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
