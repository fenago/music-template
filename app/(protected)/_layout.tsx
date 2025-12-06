import React from "react";
import { Tabs } from "expo-router";
import { CustomTabBar } from "@/components/shared/bottom-tab-bar";

export default function Layout() {
  return (
    <Tabs
      screenOptions={{ headerShown: false }}
      tabBar={(props: any) => <CustomTabBar {...props} />}
    />
  );
}
