import {
  View,
  Text,
  ScrollView,
  Image,
  Alert,
  Platform,
  TouchableOpacity,
  Switch,
  Animated,
  Dimensions,
} from "react-native";
import React, { useEffect, useRef, useState } from "react";
import { images } from "@/constants/images";
import { FormField } from "@/components/FormField";
import CustomButton from "@/components/CustomButton";
import { Link, router } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";
import { ICONS } from "@/constants/icons";
import { SafeAreaView } from "react-native-safe-area-context";

const SignUpScreen = () => {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    rememberMe: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Animation setup
  const slideAnim = useRef(
    new Animated.Value(Dimensions.get("window").height)
  ).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Start the animation when component mounts
    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: 0.5,
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleRegister = async () => {
    if (!form.username || !form.email || !form.password) {
      Alert.alert("Error", "Please fill in all the required fields");
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      Alert.alert("Login", "Account created successfully!");
      router.push("/sign-in");
    }, 1500);
  };
  return (
    <SafeAreaView className="flex-1 bg-[#FAFAFA]">
      {/* Semi-transparent background overlay */}

      <Animated.View
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "black",
          opacity: opacityAnim,
        }}
      />
      <View className="items-center mt-20">
        <Text className="text-[#22007C] text-[44.6px] font-bold">DoItNow</Text>
      </View>
      {/* Modal content */}
      <Animated.View
        style={{
          transform: [{ translateY: slideAnim }],
          flex: 1,
          justifyContent: "flex-end",
        }}
      >
        <View className="bg-[#F6F6F6] rounded-t-[30px] min-h-[80%] shadow-lg">
          <View className="w-full items-center">
            <View className="w-20 h-1 bg-gray-300 rounded-full my-3" />
          </View>

          <ScrollView contentContainerStyle={{ padding: 24 }}>
            <View className=" items-end">
              <Text className="text-[#22007C] underline underline-offset-4 font-medium">
                Need Help?
              </Text>
            </View>
            <View className="w-full">
              <Text className="text-[#000000] text-[24px] font-semibold">
                Get Started
              </Text>
              <Text className="text-[#7A889A] font-semiold">
                Create an account to get started
              </Text>
            </View>

            <FormField
              icon={ICONS.MailIcon}
              title="email"
              value={form.email}
              handleChangeText={(e) => setForm({ ...form, email: e })}
              otherStyles="mt-4"
            />

            <FormField
              icon={ICONS.UserIcon}
              title="username"
              value={form.username}
              handleChangeText={(e) => setForm({ ...form, username: e })}
              otherStyles="mt-4"
            />

            <FormField
              icon={ICONS.LockIcon}
              title="Password"
              value={form.password}
              handleChangeText={(e) => setForm({ ...form, password: e })}
              otherStyles="mt-6"
            />

            <View className="flex-row justify-between w-full items-center mt-5">
              <Text className="text-gray-700">Remember me</Text>
              <Switch
                value={form.rememberMe}
                trackColor={{ false: "#BBD1EA", true: "#000000" }}
                thumbColor={form.rememberMe ? "#22007C" : "#f4f3f4"}
                ios_backgroundColor="#22007C"
                onValueChange={() =>
                  setForm({ ...form, rememberMe: !form.rememberMe })
                }
              />
            </View>

            <CustomButton
              title={"Sign Up"}
              handlePress={handleRegister}
              containerStyles={"w-full mt-7 bg-[#BBD1EA]"}
              textStyles={"text-[#22007C]"}
              isLoading={isSubmitting}
            />

            {/* SOCIAL LOGIN */}
            <View className="mt-8 justify-center items-center">
              <Text className="text-[#000000] mx-4">or continue with</Text>

              <View className="justify-center pt-5 flex-row gap-5">
                {/* Google */}
                <TouchableOpacity
                  className={`flex-row items-center justify-center rounded-full py-4 px-6 bg-[#F6F6F6] gap-3 ${
                    isSubmitting ? "opacity-50 " : ""
                  }`}
                  style={{
                    padding: 10,
                    elevation: 3,
                    shadowColor: "#000",
                    shadowOffset: { width: 0, height: 1 },
                    shadowOpacity: 0.2,
                    shadowRadius: 1.5,
                  }}
                  onPress={() =>
                    Alert.alert(
                      "Google Login",
                      "Google login is not implemented yet"
                    )
                  }
                >
                  <Image source={images.Google_Icon} />
                </TouchableOpacity>

                {/* Apple */}
                <TouchableOpacity
                  className={`flex-row items-center justify-center rounded-full p-4 bg-[#F6F6F6] ${
                    isSubmitting ? "opacity-50" : ""
                  }`}
                  style={{
                    elevation: 3,
                    shadowColor: "#000",
                    shadowOffset: { width: 0, height: 1 },
                    shadowOpacity: 0.2,
                    shadowRadius: 1.5,
                  }}
                  onPress={() =>
                    Alert.alert(
                      "Apple Login",
                      "Apple login is not implemented yet"
                    )
                  }
                >
                  <MaterialIcons name="apple" size={32} color={"#000000"} />
                </TouchableOpacity>
              </View>
            </View>

            <View className="justify-center pt-8 flex-row gap-2 mb-4">
              <Text className="text-black text-lg font-pregular">
                Already have an account?
              </Text>
              <Link
                href={"/sign-up"}
                className="text-lg font-medium text-[#22007C]"
              >
                <Text>Login</Text>
              </Link>
            </View>
          </ScrollView>
        </View>
      </Animated.View>
    </SafeAreaView>
  );
};

export default SignUpScreen;
