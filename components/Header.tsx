import { View, Text, Pressable } from "react-native";
import React from "react";
import { ICONS } from "@/constants/icons";
import { formatFullDate } from "@/utils/formatFullDate";
import { Image } from "react-native";

interface HeaderProps {
  name?: string;
  title?: string;
  onMenuPress?: () => void;
}

export default function Header({
  name = "blaq",

  title = "Dashboard",
  onMenuPress,
}: HeaderProps) {
  const date = new Date();
  return (
    <View className="bg-[#04052E] h-[160px] rounded-b-[20px] justify-center items-center pb-6">
      <View className="w-full px-4">
        <View className="w-full flex flex-row justify-between items-center">
          <View className="flex gap-2 flex-col min-h[44px]">
            <Text className="text-white font-medium text-xl">
              {name ? `Welcome, ${name}.` : " "}
            </Text>
            <Text className="text-white font-medium">
              {formatFullDate(date)}
            </Text>
          </View>

          <Pressable onPress={onMenuPress} className="h-10 w-10">
            <Image source={ICONS.Hamburger} />
          </Pressable>
        </View>
        <Text className="text-white font-medium text-2xl mt-4">{title}</Text>
      </View>
    </View>
  );
}
