import React, { useEffect, useState } from "react";
import { Keyboard, Platform } from "react-native";
import { Pressable } from "@/components/ui/pressable";
import { Text } from "@/components/ui/text";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { Icon } from "@/components/ui/icon";
import {
  HomeIcon,
  SearchIcon,
  LibraryIcon,
  ProfileIcon,
  ActiveHomeIcon,
  ActiveProfileIcon,
  ActiveLibraryIcon,
  ActiveSearchIcon,
} from "@/components/shared/icon";
import { HStack } from "@/components/ui/hstack";

interface TabItem {
  label: string;
  path: string;
  icon: React.ElementType;
  activeIcon: React.ElementType;
}

const tabItems: TabItem[] = [
  {
    label: "Home",
    path: "home",
    icon: HomeIcon,
    activeIcon: ActiveHomeIcon,
  },
  {
    label: "Search",
    path: "search",
    icon: SearchIcon,
    activeIcon: ActiveSearchIcon,
  },
  {
    label: "Library",
    path: "library",
    icon: LibraryIcon,
    activeIcon: ActiveLibraryIcon,
  },
  {
    label: "Profile",
    path: "profile",
    icon: ProfileIcon,
    activeIcon: ActiveProfileIcon,
  },
];

export function CustomTabBar(props: BottomTabBarProps) {
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);

  useEffect(() => {
    const keyboardDidShow = Keyboard.addListener("keyboardDidShow", () =>
      setKeyboardVisible(true)
    );
    const keyboardDidHide = Keyboard.addListener("keyboardDidHide", () =>
      setKeyboardVisible(false)
    );

    return () => {
      keyboardDidShow.remove();
      keyboardDidHide.remove();
    };
  }, []);

  return (
    <HStack
      className={`bg-background-0 px-5 pt-3 pb-safe justify-between min-h-[75px] ${
        isKeyboardVisible && Platform.OS === "android" ? "hidden" : "flex"
      }`}
    >
      {tabItems.map((route, index) => {
        const isActive =
          props.state.routeNames[props.state.index] === route.path;
        return (
          <Pressable
            key={index}
            onPress={() => {
              props.navigation.navigate(route.path);
            }}
            className="flex-1 items-center justify-center gap-1.5"
          >
            <Icon
              as={isActive ? route.activeIcon : route.icon}
              // className={`w-6 h-6 ${
              //   isActive
              //     ? "fill-background-700 text-background-700"
              //     : "fill-background-100 stroke-none"
              // }`}
              className={`w-6 h-6`}
            />
            <Text
              size="sm"
              className={`${
                isActive ? "text-typography-700" : "text-typography-200"
              }`}
            >
              {route.label}
            </Text>
          </Pressable>
        );
      })}
    </HStack>
  );
}
