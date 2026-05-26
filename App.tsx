import { Ionicons } from '@expo/vector-icons';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AddItemScreen } from './src/screens/AddItemScreen';
import { ProfileScreen } from './src/screens/ProfileScreen';
import { TryOnScreen } from './src/screens/TryOnScreen';
import { WardrobeScreen } from './src/screens/WardrobeScreen';
import { colors } from './src/styles/theme';

type TabParamList = {
  Wardrobe: undefined;
  AddItem: undefined;
  TryOn: undefined;
  Profile: undefined;
};

const Tab = createBottomTabNavigator<TabParamList>();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar style="dark" />
        <Tab.Navigator
          screenOptions={({ route }) => ({
            headerShown: false,
            tabBarActiveTintColor: colors.primary,
            tabBarInactiveTintColor: colors.muted,
            tabBarStyle: {
              backgroundColor: colors.surface,
              borderTopColor: colors.border,
              height: 86,
              paddingBottom: 24,
              paddingTop: 8
            },
            tabBarIcon: ({ color, size }) => (
              <Ionicons name={iconForRoute(route.name)} size={size} color={color} />
            )
          })}
        >
          <Tab.Screen name="Wardrobe" component={WardrobeScreen} options={{ tabBarLabel: '衣橱' }} />
          <Tab.Screen name="AddItem" component={AddItemScreen} options={{ tabBarLabel: '添加' }} />
          <Tab.Screen name="TryOn" component={TryOnScreen} options={{ tabBarLabel: '试穿' }} />
          <Tab.Screen name="Profile" component={ProfileScreen} options={{ tabBarLabel: '我的' }} />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

function iconForRoute(routeName: keyof TabParamList): keyof typeof Ionicons.glyphMap {
  if (routeName === 'AddItem') return 'add-circle-outline';
  if (routeName === 'TryOn') return 'sparkles-outline';
  if (routeName === 'Profile') return 'person-outline';
  return 'shirt-outline';
}
