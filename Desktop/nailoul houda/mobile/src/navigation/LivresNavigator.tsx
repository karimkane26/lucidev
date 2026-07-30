import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LivresScreen from '../screens/LivresScreen';
import LivreDetailScreen from '../screens/LivreDetailScreen';
import type { LivresStackParamList } from './types';

const Stack = createNativeStackNavigator<LivresStackParamList>();

export default function LivresNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Livres" component={LivresScreen} options={{ title: 'Livres' }} />
      <Stack.Screen
        name="LivreDetail"
        component={LivreDetailScreen}
        options={({ route }) => ({ title: route.params.titre })}
      />
    </Stack.Navigator>
  );
}
