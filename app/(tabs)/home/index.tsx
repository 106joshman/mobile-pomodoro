import {
  View,
  Text,
  Image,
  Pressable,
  TouchableOpacity,
  Alert,
} from "react-native";
import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { ICONS } from "@/constants/icons";
import { FontAwesome, FontAwesome6 } from "@expo/vector-icons";
import MenuModal from "@/components/MenuModal";
import { router } from "expo-router";
import Header from "@/components/Header";

const labelTags = [
  { id: 0, name: "Work", color: "#E74C3C" },
  { id: 1, name: "Personal", color: "#F48926" },
  { id: 2, name: "Study", color: "#3498DB" },
  { id: 3, name: "Habits", color: "#6DB65B" },
];
const priorityTags = [
  { id: 0, name: "High", color: "#E74C3C" },
  { id: 1, name: "Medium", color: "#6DB65B" },
  { id: 2, name: "Low", color: "#FFD333" },
];

const menuList = [
  { id: 0, name: "Profile", icon: ICONS.SolidUserIcon },
  { id: 1, name: "Notifications", icon: ICONS.NotificationIcon },
  { id: 2, name: "Setting", icon: ICONS.SettingIcon },
];

const Home = () => {
  const [menuVisible, setMenuVisible] = useState(false);

  // Toggle menu visibility
  const toggleMenu = () => {
    setMenuVisible(!menuVisible);
  };

  // Handle menu item press
  const handleMenuItemPress = (item: { id: any }) => {
    // Handle navigation or actions based on the selected item
    switch (item.id) {
      case 0: // Profile
        Alert.alert("Profile", "Navigate to Profile screen");
        break;
      case 1: // Notifications
        Alert.alert("Notifications", "Navigate to Notifications screen");
        break;
      case 2: // Settings
        Alert.alert("Settings", "Navigate to Settings screen");
        break;
      default:
        break;
    }
  };

  return (
    <SafeAreaView className="h-full">
      <MenuModal
        isVisible={menuVisible}
        onClose={() => setMenuVisible(false)}
        menuItems={menuList}
        onItemPress={handleMenuItemPress}
        showHandle={true}
        bottomOffset={30}
      />

      <Header name="blaq" title="Dashboard" onMenuPress={toggleMenu} />

      <View>
        <View className="flex flex-row justify-between items-center px-4 my-4 w-[65%] mx-auto gap-5">
          <Pressable
            onPress={() => router.push("/home/tasks")}
            className="justify-cewnter items-center gap-2"
          >
            <View className="border border-[#22007C] rounded-xl py-4 px-10">
              <Image
                source={ICONS.TaskIcon}
                resizeMode="contain"
                className="w-8 h-8"
              />
            </View>
            <Text className="test-[15px] font-normal">Tasks</Text>
          </Pressable>

          <Pressable
            onPress={() => router.push("/calendar")}
            className="justify-cewnter items-center gap-2"
          >
            <View className="border border-[#22007C] rounded-xl py-4 px-10">
              <Image
                source={ICONS.CalendarIcon}
                resizeMode="contain"
                className="w-8 h-8"
              />
            </View>
            <Text className="test-[15px] font-normal">Calendar</Text>
          </Pressable>
        </View>

        <View>
          <View className="px-4">
            <View className="flex flex-row justify-between items-center my-4">
              <Text className="text-xl font-bold">Projects</Text>
              <TouchableOpacity onPress={() => {}}>
                <Image
                  source={ICONS.AddIcon}
                  resizeMode="contain"
                  className="w-10 h-10"
                />
              </TouchableOpacity>
            </View>
          </View>

          <View className="px-4">
            <View className="flex flex-row justify-between items-center my-4">
              <Text className="text-xl font-bold">Labels</Text>
              <TouchableOpacity onPress={() => {}}>
                <Image
                  source={ICONS.AddIcon}
                  resizeMode="contain"
                  className="w-10 h-10"
                />
              </TouchableOpacity>
            </View>

            <View className="flex-row flex-wrap justify-between">
              {labelTags.map((tags) => (
                <View
                  key={tags.id}
                  className="bg-[#FFF] rounded-lg px-5 py-2 mb-4 mr-4 w-[45%] h-[50px] flex flex-row items-center gap-6"
                >
                  <FontAwesome6 name="tag" size={24} color={tags.color} />
                  <Text className="font-medium">{tags.name}</Text>
                </View>
              ))}
            </View>
          </View>

          <View className="px-4">
            <View className="flex flex-row justify-between items-center px-4 my-4">
              <Text className="text-xl font-bold">Priority</Text>
              <TouchableOpacity onPress={() => {}}>
                <Image
                  source={ICONS.AddIcon}
                  resizeMode="contain"
                  className="w-10 h-10"
                />
              </TouchableOpacity>
            </View>

            <View className="flex-row justify-between">
              {priorityTags.map((tags) => (
                <View
                  key={tags.id}
                  className="bg-[#FFF] rounded-lg px-5 py-2 mb-4 mr-4 w-[30%] h-[50px] flex flex-row items-center gap-6"
                >
                  <FontAwesome name="circle" size={24} color={tags.color} />
                  <Text className="font-medium" style={{ color: tags.color }}>
                    {tags.name}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Home;
