import React, { useEffect } from "react";
import { ActivityIndicator, StatusBar, View } from "react-native";
import { NavigationContainer, DefaultTheme } from "@react-navigation/native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { useFonts } from "expo-font";
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
} from "@expo-google-fonts/inter";
import {
  Manrope_600SemiBold,
  Manrope_700Bold,
  Manrope_800ExtraBold,
} from "@expo-google-fonts/manrope";
import * as Notifications from "expo-notifications";
import { AppTabs } from "@/navigation/AppTabs";
import { AppDataProvider } from "@/state/AppDataContext";
import { theme } from "@/theme/theme";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: false,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

const navTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: theme.colors.surface,
    card: theme.colors.surface,
    primary: theme.colors.primary,
    text: theme.colors.onSurface,
    border: "transparent",
    notification: theme.colors.error,
  },
};

export default function App() {
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Manrope_600SemiBold,
    Manrope_700Bold,
    Manrope_800ExtraBold,
  });

  useEffect(() => {
    void Notifications.requestPermissionsAsync();
  }, []);

  if (!fontsLoaded) {
    return (
      <View
        style={{
          flex: 1,
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: theme.colors.surface,
        }}
      >
        <StatusBar barStyle="dark-content" />
        <ActivityIndicator color={theme.colors.primary} />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <AppDataProvider>
        <NavigationContainer theme={navTheme}>
          <StatusBar barStyle="dark-content" />
          <AppTabs />
        </NavigationContainer>
      </AppDataProvider>
    </SafeAreaProvider>
  );
}
