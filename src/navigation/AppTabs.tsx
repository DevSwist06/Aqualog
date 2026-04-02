import React from "react";
import { StyleSheet, View } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { HomeScreen } from "@/screens/HomeScreen";
import { CalendarScreen } from "@/screens/CalendarScreen";
import { SetupScreen } from "@/screens/SetupScreen";
import { theme } from "@/theme/theme";
import { LabelText } from "@/ui/Typography";

const Tab = createBottomTabNavigator();

function TabLabel({ focused, title }: { focused: boolean; title: string }) {
  return (
    <View style={[styles.tabLabel, focused ? styles.tabLabelActive : null]}>
      <LabelText style={[styles.tabText, focused ? styles.tabTextActive : null]}>{title}</LabelText>
    </View>
  );
}

export function AppTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarShowLabel: true,
        tabBarIconStyle: { display: "none" },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{ tabBarLabel: ({ focused }) => <TabLabel focused={focused} title="Home" /> }}
      />
      <Tab.Screen
        name="Calendar"
        component={CalendarScreen}
        options={{ tabBarLabel: ({ focused }) => <TabLabel focused={focused} title="Calendar" /> }}
      />
      <Tab.Screen
        name="Setup"
        component={SetupScreen}
        options={{ tabBarLabel: ({ focused }) => <TabLabel focused={focused} title="Setup" /> }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    position: "absolute",
    left: 18,
    right: 18,
    bottom: 18,
    height: 76,
    paddingBottom: 14,
    paddingTop: 14,
    backgroundColor: theme.colors.glass,
    borderTopWidth: 0,
    elevation: 0,
    borderRadius: theme.radius.full,
  },
  tabLabel: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: theme.radius.full,
  },
  tabLabelActive: {
    backgroundColor: theme.colors.primarySoft,
  },
  tabText: {
    color: theme.colors.onSurfaceMuted,
  },
  tabTextActive: {
    color: theme.colors.primary,
  },
});
