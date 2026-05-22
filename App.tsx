import React from 'react';
import { StyleSheet, View, ActivityIndicator } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { NavigationContainer, LinkingOptions } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import AuthStack from './navigation/AuthStack';
import DrawerNavigator from './navigation/DrawerNavigator';

/** Deep link config: foodapp://restaurant/123 → RestaurantDetail */
const linking: LinkingOptions<ReactNavigation.RootParamList> = {
  prefixes: ['foodapp://'],
  config: {
    screens: {
      RestaurantDetail: 'restaurant/:id',
      Cart: 'cart',
    } as any,
  },
};

function RootNavigator() {
  const { user, loading, onboarded } = useAuth();

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#8B3A62" />
      </View>
    );
  }

  // Onboarding is session-only: always shows first on every launch.
  // Only go straight to the main app once BOTH user is set AND they've
  // tapped Get Started in this session.
  return (user && onboarded) ? <DrawerNavigator /> : <AuthStack />;
}

export default function App() {
  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <AuthProvider>
          <CartProvider>
            <NavigationContainer linking={linking}>
              <RootNavigator />
            </NavigationContainer>
          </CartProvider>
        </AuthProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FDF5F9' },
});
