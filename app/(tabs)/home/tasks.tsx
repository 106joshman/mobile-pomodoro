import {
  View,
  Text,
  Alert,
  Image,
  Pressable,
  TouchableOpacity,
  ActivityIndicator,
  FlatList,
  RefreshControl,
} from "react-native";
import React, { useEffect } from "react";
import Header from "@/components/Header";
import { ICONS } from "@/constants/icons";
import MenuModal from "@/components/MenuModal";
import { FontAwesome6 } from "@expo/vector-icons";
import { router } from "expo-router";
// import { deleteTask, getTasks } from "@/utils/service";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { getRelativeDueDateLabel } from "@/utils/getRelativerDueDate";
import { deleteItem, getItems } from "@/utils/service";
import { SafeAreaView } from "react-native-safe-area-context";

const menuList = [
  { id: 0, name: "Profile", icon: ICONS.SolidUserIcon },
  { id: 1, name: "Notifications", icon: ICONS.NotificationIcon },
  { id: 2, name: "Setting", icon: ICONS.SettingIcon },
];

export default function AllTasks() {
  const [menuVisible, setMenuVisible] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [refreshing, setRefreshing] = React.useState(false);
  const insets = useSafeAreaInsets();

  const [taskList, setTaskList] = React.useState<any[]>([]);

  const toggleMenu = () => {
    setMenuVisible(!menuVisible);
  };

  // Handle menu item press
  const handleMenuItemPress = (item: { id: any }) => {
    console.log("Menu item pressed:", item);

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

  const fetchTasks = async () => {
    setLoading(true);
    setRefreshing(true);
    const tasks = await getItems("task");
    setTaskList(tasks);
    setLoading(false);
    setRefreshing(false);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High":
        return "#E74C3C"; // red
      case "Medium":
        return "#6DB65B"; // green
      case "Low":
        return "#FFD333"; // yellow
      default:
        return "#000"; // default color
    }
  };

  const handleDeleteTask = async (taskId: string) => {
    try {
      await deleteItem(taskId);
      setTaskList((prevTasks) =>
        prevTasks.filter((task) => task.id !== taskId)
      );
    } catch (error) {
      console.error("Error deleting task:", error);
      Alert.alert("Error", "Failed to delete task");
    }
  };

  const onRefresh = () => {
    fetchTasks();
  };

  console.log(taskList);
  return (
    <SafeAreaView className="flex1 h-full">
      <MenuModal
        isVisible={menuVisible}
        onClose={() => setMenuVisible(false)}
        menuItems={menuList}
        onItemPress={handleMenuItemPress}
        showHandle={true}
        bottomOffset={30}
      />

      <Header name="name" title="My Tasks" onMenuPress={toggleMenu} />

      <View
        className="border border-[#22007C] rounded-lg p-4"
        style={{
          marginTop: 10,
          width: 100,
          alignSelf: "flex-end",
          marginRight: 5,
        }}
      >
        <Text className="text-[#22007C] text-sm justify-center items-center text-center">
          Focus Mode
        </Text>
      </View>

      {loading ? (
        <View className="flex-1 justify-center h-full w-full items-center">
          <ActivityIndicator size={"large"} color={"#22007C"} />
        </View>
      ) : (
        <FlatList
          data={taskList}
          renderItem={({ item: task }) => (
            <View className="flex-1 mt-4 w-full px-4">
              <View
                key={task.id}
                className="bg-white rounded-lg p-4 flex-row justify-between items-center shadow-sm"
              >
                <View className="flex-row items-center">
                  {/* Circle Checkbox */}
                  <TouchableOpacity
                    style={{
                      borderColor: getPriorityColor(task.priority),
                      width: 20,
                      height: 20,
                      borderWidth: 2,
                      borderRadius: 30,
                      marginRight: 10,
                    }}
                    onPress={() =>
                      Alert.alert(
                        "Warning",
                        "Are you sure you want to delete this task?",
                        [
                          { text: "Cancel", style: "cancel" },
                          {
                            text: "Delete",
                            onPress: () => handleDeleteTask(task.id),
                          },
                        ]
                      )
                    }
                  />

                  {/* Task Text */}
                  <View>
                    <Text className="text-black text-lg font-semibold">
                      {task.title}
                    </Text>
                    <Text className="text-[#7A889A] text-sm">
                      {getRelativeDueDateLabel(task.dueDate)}
                    </Text>
                  </View>
                </View>

                <TouchableOpacity>
                  <Text className="text-[#7A889A] text-sm">Add label</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
          keyExtractor={(item) => item?.id?.toString() || ""}
          contentContainerStyle={{
            paddingBottom: insets.bottom + 20,
          }}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={["#22007C"]}
              tintColor="#22007C"
            />
          }
          ListEmptyComponent={
            <View className="flex-1 justify-center items-center mt-20">
              <View
                className=" justify-center items-center"
                style={{ marginBottom: 10, width: "60%" }}
              >
                <Text className="text-xl font-semibold">
                  Ready to conquer new goals?
                </Text>
                <Text className="text-[15px]" style={{ textAlign: "center" }}>
                  Add your first task and watch your productivity soar.
                </Text>
              </View>

              <Image source={ICONS.NoteIcon} />
              <Pressable
                onPress={() =>
                  router.push({
                    pathname: "/createTask",
                    params: { type: "task" },
                  })
                }
                style={{
                  top: -35,
                  width: 60,
                  height: 60,
                  borderRadius: 30,
                  backgroundColor: "#22007C",
                  justifyContent: "center",
                  alignItems: "center",
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 4 },
                  shadowOpacity: 0.3,
                  shadowRadius: 6,
                  elevation: 6,
                  left: 70,
                }}
              >
                <FontAwesome6 name="plus" size={32} color="white" />
              </Pressable>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
}
