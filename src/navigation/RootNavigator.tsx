import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { LoadingView } from '../components/LoadingView';
import { useAuth } from '../hooks/useAuth';
import { DetailScreen } from '../screens/DetailScreen';
import { RootStackParamList } from '../types/navigation';
import { AuthNavigator } from './AuthNavigator';
import { MainTabNavigator } from './MainTabNavigator';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator = (): React.JSX.Element => {
  const { user, isInitializing } = useAuth();

  if (isInitializing) {
    return <LoadingView message="認証状態を確認中..." />;
  }

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#faf7f6' },
        contentStyle: { backgroundColor: '#faf7f6' },
      }}
    >
      {user ? (
        <>
          <Stack.Screen name="Main" component={MainTabNavigator} options={{ headerShown: false }} />
          <Stack.Screen name="Detail" component={DetailScreen} options={{ title: 'ワイン詳細' }} />
        </>
      ) : (
        <Stack.Screen name="Auth" component={AuthNavigator} options={{ headerShown: false }} />
      )}
    </Stack.Navigator>
  );
};
