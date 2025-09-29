import { View, Text, TextInput, TouchableOpacity, Image } from "react-native";
import React, { useState } from "react";
import { ICONS } from "@/constants/icons";

interface FormFieldProps {
  title: string;
  value: string;
  placeholder?: string;
  otherStyles: string;
  handleChangeText: (text: string) => void;
  keyboardType?: string;
  icon?: any;
}

export const FormField = ({
  title,
  value,
  placeholder,
  handleChangeText,
  otherStyles,
  icon,
  ...props
}: FormFieldProps) => {
  const [showPassword, setShowPassword] = useState(false);
  return (
    <View className={`space-y-2 ${otherStyles}`}>
      <View className="border border-[#BBD1EA] w-full h-[50px] px-4 rounded-2xl focus:border-secondary items-center flex-row">
        <Image source={icon} />
        <TextInput
          // @ts-ignore
          name={title}
          className="flex-1 font-psemibold text-xl text-[#000000] px-2"
          value={value}
          placeholder={placeholder}
          onChangeText={handleChangeText}
          placeholderTextColor="#7B7B8B"
          secureTextEntry={title === "Password" && !showPassword}
        />

        {title === "Password" && (
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            <Image
              source={!showPassword ? ICONS.eye : ICONS.eyeHide}
              resizeMode="contain"
              className="w-8 h-8"
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};
