import MenuModal from "@/components/MenuModal";
import { ICONS } from "@/constants/icons";
import { FontAwesome6 } from "@expo/vector-icons";
import { router, Tabs, usePathname } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import { Animated, Image, Platform, Pressable, Text, View } from "react-native";

interface TabIconProps {
  icon: any;
  color: string;
  name: string;
  focused: boolean;
}

const TabIcon = ({ icon, color, name, focused }: TabIconProps) => {
  return (
    <View className="items-center justify-center gap-2 pt-4">
      <Image source={icon} resizeMode="contain" className="w-8 h-8" />
      <Text
        className={`${focused ? "font-psemibold" : "font-pregular"} text-xs`}
        style={{ color: color }}
      >
        {name}
      </Text>
    </View>
  );
};

const menuList = [
  { id: 0, name: "Add New Task", icon: ICONS.BlackTaskIcon },
  { id: 1, name: "Add New Project", icon: ICONS.BlackFolderIcon },
  { id: 2, name: "Set Reminder", icon: ICONS.BlackAlarmIcon },
];

export const unstable_settings = { initialrouteName: "home" };

export default function TabLayout() {
  const [startMenuVisible, setStartMenuVisible] = useState(false);
  const animation = useRef(new Animated.Value(1)).current;
  const pathname = usePathname();

  // Handle menu item press
  const handleMenuItemPress = (item: { id: string | number }) => {
    // Handle navigation or actions based on the selected item
    switch (item.id) {
      case 0: // NEW TASK
        router.push({ pathname: "/createTask", params: { type: "task" } });
        break;
      case 1: // NEW PROJECT
        router.push({ pathname: "/createTask", params: { type: "project" } });
        break;
      case 2: // SET REMINDER
        router.push({ pathname: "/createTask", params: { type: "reminder" } });
        break;
      default:
        break;
    }
  };

  useEffect(() => {
    // Animate based on whether we're on the profile page
    const isOnProfile = pathname?.includes("calendar");

    Animated.timing(animation, {
      toValue: isOnProfile ? 0 : 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [pathname]);

  return (
    <>
      {/* CREATE MODAL */}
      <MenuModal
        isVisible={startMenuVisible}
        onClose={() => setStartMenuVisible(false)}
        menuItems={menuList}
        onItemPress={handleMenuItemPress}
        showHandle={true}
        bottomOffset={70}
      />

      <Tabs
        screenOptions={{
          tabBarShowLabel: false,
          headerShown: false,
          tabBarItemStyle: { paddingTop: 10 },
          tabBarStyle: Platform.select({
            ios: {
              position: "absolute",
              height: 84,
            },
            default: {
              backgroundColor: "#FFFFFF",
              borderTopWidth: 1,
              borderTopColor: "#FFFFFF",
              height: 84,
              paddingBottom: 10,
            },
          }),
        }}
      >
        <Tabs.Screen
          name="home"
          options={{
            title: "Home",
            tabBarIcon: ({ color, focused }) => (
              <TabIcon
                icon={focused ? ICONS.homeFocused : ICONS.homeUnFocused}
                name=""
                color={color}
                focused={focused}
              />
            ),
          }}
        />

        <Tabs.Screen
          name="create"
          options={{
            tabBarButton: (props) => (
              <Pressable
                onPress={() => setStartMenuVisible(true)}
                style={{
                  top: -30,
                  width: 60,
                  height: 60,
                  borderRadius: 30,
                  backgroundColor: "#263238",
                  justifyContent: "center",
                  alignItems: "center",
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 4 },
                  shadowOpacity: 0.3,
                  shadowRadius: 6,
                  elevation: 6,
                  display: "none",
                }}
              >
                <FontAwesome6 name="plus" size={32} color="white" />
              </Pressable>
            ),
          }}
        />

        <Tabs.Screen
          name="calendar"
          options={{
            title: "calendar",
            tabBarIcon: ({ color, focused }) => (
              <TabIcon
                icon={focused ? ICONS.calendarFocused : ICONS.calendarUnFocused}
                name=""
                color={color}
                focused={focused}
              />
            ),
          }}
        />
      </Tabs>

      <Animated.View
        style={{
          opacity: animation,
          transform: [
            {
              scale: animation.interpolate({
                inputRange: [0, 1],
                outputRange: [0.8, 1],
              }),
            },
          ],
        }}
      >
        <Pressable
          onPress={() => setStartMenuVisible(true)}
          style={{
            position: "absolute",
            bottom: 50, // adjust if needed based on tab bar height
            alignSelf: "center",
            width: 60,
            height: 60,
            borderRadius: 30,
            backgroundColor: "#263238",
            justifyContent: "center",
            alignItems: "center",
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3,
            shadowRadius: 6,
            elevation: 6,
          }}
        >
          <FontAwesome6 name="plus" size={32} color="white" />
        </Pressable>
      </Animated.View>
    </>
  );
}
