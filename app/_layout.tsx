//layout.tsx
//can we make this app only use light mode strictly for now
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useState } from 'react';
import { StatusBar } from "expo-status-bar";

import '../global.css';
import { useColorScheme } from 'react-native';

export {
  // Catch any errors thrown by the Layout component.
  ErrorBoundary,
} from 'expo-router';

export const unstable_settings = {
  // Ensure that reloading on `/modal` keeps a back button present.
  initialRouteName: '(tabs)',
};

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
    ...FontAwesome.font,
  });

  // Primitive auth states
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const [isOnboarded, setIsOnboarded] = useState(true); // FOR NOW ALWAYS FALSE

  // Expo Router uses Error Boundaries to catch errors in the navigation tree.
  useEffect(() => {
    if (error) throw error;
  }, [error]);

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return (
    <>
      {/* TRANSLUCENT STATUS BAR */}
      <StatusBar
        translucent
        backgroundColor="transparent"
        style="dark"
      />
      <RootLayoutNav 
        isAuthenticated={isAuthenticated}
        isOnboarded={isOnboarded}
      />
    </>
  );
}

function RootLayoutNav({ isAuthenticated, isOnboarded }: { isAuthenticated: boolean; isOnboarded: boolean }) {
  const colorScheme = useColorScheme();
  return (
    <ThemeProvider value={DefaultTheme}>
      <Stack screenOptions={{ headerShown: false }}>
          {/* 1. Welcome */}
          {!isOnboarded && (
            <Stack.Screen
              name="welcome"
              options={{ headerShown: false }}
            />
          )}
          {/* 2. Auth */}
          {isOnboarded && !isAuthenticated && (
            <Stack.Screen
              name="(auth)/index"
              options={{ headerShown: false }}
            />
          )}
          {/* 3. Main App */}
          {isOnboarded && isAuthenticated && (
            <Stack.Screen
              name="(tabs)"
              options={{ headerShown: false }}
            />
          )}
          {/* Modals */}
          <Stack.Screen
            name="modal"
            options={{ presentation: 'modal' }}
          />
      </Stack>
    </ThemeProvider>
  );
}