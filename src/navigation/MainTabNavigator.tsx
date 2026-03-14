import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import React from 'react';
import { AccountScreen } from '../screens/AccountScreen';
import { HistoryScreen } from '../screens/HistoryScreen';
import { HomeScreen } from '../screens/HomeScreen';
import { MainTabParamList } from '../types/navigation';

const Tab = createBottomTabNavigator<MainTabParamList>();

const getTabIcon = (routeName: keyof MainTabParamList, focused: boolean): keyof typeof Ionicons.glyphMap => {
  if (routeName === 'Home') {
    return focused ? 'wine' : 'wine-outline';
  }
  if (routeName === 'History') {
    return focused ? 'time' : 'time-outline';
  }
  return focused ? 'person' : 'person-outline';
};

export const MainTabNavigator = (): React.JSX.Element => {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={({ route }) => ({
        headerStyle: { backgroundColor: '#faf7f6' },
        tabBarActiveTintColor: '#7a2434',
        tabBarStyle: { backgroundColor: '#fff', height: 58, paddingBottom: 6 },
        tabBarIcon: ({ focused, color, size }) => (
          <Ionicons name={getTabIcon(route.name, focused)} size={size} color={color} />
        ),
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'ホーム' }} />
      <Tab.Screen name="History" component={HistoryScreen} options={{ title: 'ワイン履歴' }} />
      <Tab.Screen name="Account" component={AccountScreen} options={{ title: 'アカウント' }} />
    </Tab.Navigator>
  );
};
