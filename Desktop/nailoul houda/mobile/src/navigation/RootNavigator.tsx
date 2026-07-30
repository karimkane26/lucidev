import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import BioScreen from '../screens/BioScreen';
import MediasScreen from '../screens/MediasScreen';
import LivresNavigator from './LivresNavigator';
import type { RootTabParamList } from './types';

const Tab = createBottomTabNavigator<RootTabParamList>();

export default function RootNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator screenOptions={{ tabBarActiveTintColor: '#0f766e' }}>
        <Tab.Screen name="Bio" component={BioScreen} options={{ title: 'Biographie' }} />
        <Tab.Screen
          name="LivresStack"
          component={LivresNavigator}
          options={{ title: 'Livres', headerShown: false }}
        />
        <Tab.Screen name="Medias" component={MediasScreen} options={{ title: 'Médias' }} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
