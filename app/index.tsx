import { Image, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
// import { images } from "@/constants/images";
import CustomButton from "@/components/CustomButton";
import { StatusBar } from "expo-status-bar";
import { Redirect, router } from "expo-router";
// import { useGlobalContext } from "../context/GlobalProvider";

export default function App() {
  // const { isLoading, isLoggedIn } = useGlobalContext();

  // if (!isLoading && !isLoggedIn) return <Redirect href={"/home"} />;

  // console.log(isLoading, isLoggedIn);
  return (
    <SafeAreaView className="bg-white h-full">
      <ScrollView contentContainerStyle={{ height: "100%" }}>
        <View className="w-full min-h-[85vh] px-4 justify-center items-center">
          <View className="w-full h-[55vh] justify-center items-center">
            <View className="mb-10">
              <Text className="text-[#22007C] text-[44.6px] font-bold">
                DoItNow
              </Text>
            </View>

            <View className="bg-[#22007C] w-[125px] h-[105px] rounded-[54.11px] justify-center items-center pt-7 pb-6 px-6">
              <Text className="text-white text-[44px] font-psemibold flex gap-5">
                D<View className="h-1.5 w-1.5 rounded-full bg-white" />I
                <View className="h-1.5 w-1.5 rounded-full bg-white" />N
              </Text>
            </View>
          </View>
          
          <CustomButton
            title="Login"
            handlePress={() => router.push("/home")}
            // handlePress={() => router.push("/sign-in")}
            containerStyles="w-full mt-7 bg-[#22007C]"
            textStyles={"text-white font-psemibold"}
            isLoading={false}
          />
          <CustomButton
            title="Sign Up"
            handlePress={() => router.push("/sign-up")}
            containerStyles="w-full mt-7 bg-[#BBD1EA]"
            textStyles={"text-[#22007C] font-psemibold"}
            isLoading={false}
          />
        </View>
      </ScrollView>
      <StatusBar backgroundColor="#161122" style="light" />
    </SafeAreaView>
  );
}
