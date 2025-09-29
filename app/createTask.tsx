import {
  View,
  Text,
  Modal,
  Pressable,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Platform,
  KeyboardAvoidingView,
  ScrollView,
  Image,
} from "react-native";
import React, { useState } from "react";
import { router, useLocalSearchParams, usePathname } from "expo-router";
import { Entypo, Ionicons } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";
import { Picker } from "@react-native-picker/picker";
import { ICONS } from "@/constants/icons";
import { saveItem } from "@/utils/service";

export default function CreateTask() {
  const { type } = useLocalSearchParams();
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showMore, setShowMore] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [date, setDate] = useState(new Date());
  const [formField, setFormField] = useState({
    title: "",
    dueDate: "",
    subTask: [],
    priority: "",
    description: "",
    taskColorCode: "",
  });

  const handleToggleDatePicker = () => {
    setShowDatePicker(!showDatePicker);
  };

  const handleDateChange = (event: any, selectedDate: Date | undefined) => {
    if (Platform.OS === "android") setShowDatePicker(false);
    if (event.type === "set" && selectedDate) {
      setDate(selectedDate);
      setFormField({
        ...formField,
        dueDate: selectedDate.toDateString(),
      });
    }
  };

  const priorityTags = [
    { id: 0, name: "High", color: "#E74C3C" },
    { id: 1, name: "Medium", color: "#6DB65B" },
    { id: 2, name: "Low", color: "#FFD333" },
  ];

  const colorOptions = [
    "#E74C3C", // red
    "#F48926", // orange
    "#83CC20", // yellow
    "#3498DB", // blue
    "#755246", // brown
    "#9747FF", // purple
    "#FF47AA", // pink
    "#47D3FF", // light blue
  ];

  const itemType = type as "task" | "reminder" | "project";

  const handleAddTask = async () => {
    if (!formField.title || !formField.dueDate) {
      alert("Title and Date are required");
      return;
    }

    await saveItem(formField, itemType);
    setFormField({
      title: "",
      dueDate: "",
      subTask: [],
      priority: "",
      description: "",
      taskColorCode: "",
    });
    setShowSuccessModal(true);
  };

  const disableMoreButton = !formField?.title || !formField.dueDate;
  const disableSubmitButton =
    (disableMoreButton && !formField?.priority) || !formField.taskColorCode;

  return (
    <Modal visible={true} animationType="slide">
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.container}>
            <View style={styles.contentWrapper}>
              {/* Close Icon */}
              <View style={styles.closeButtonWrapper}>
                <TouchableOpacity onPress={() => router.back()}>
                  <Ionicons name="close" size={30} color="black" />
                </TouchableOpacity>
              </View>

              {/* Title */}
              <Text style={styles.title}>
                Add a new{" "}
                {type.includes("task")
                  ? "task"
                  : type.includes("project")
                  ? "project"
                  : "reminder"}
              </Text>

              {/* Form Fields */}
              <View style={styles.formWrapper}>
                {/* Name Field */}
                <View>
                  <Text style={styles.label}>Title</Text>
                  <TextInput
                    value={formField?.title}
                    onChangeText={(text) =>
                      setFormField({ ...formField, title: text })
                    }
                    placeholder={`${type} name`}
                    style={styles.input}
                  />
                </View>

                {/* Due Date Field */}
                <View>
                  <Text style={styles.label}>
                    {type !== "reminder" ? "Due Date & Time" : "Date"}
                  </Text>
                  <Pressable onPress={handleToggleDatePicker}>
                    <TextInput
                      value={formField?.dueDate}
                      placeholder="Select date & time"
                      style={styles.input}
                      editable={false}
                      onChange={(e) => {
                        setFormField({
                          ...formField,
                          dueDate: e.nativeEvent.text,
                        });
                      }}
                    />
                  </Pressable>

                  {showDatePicker && (
                    <DateTimePicker
                      mode="date"
                      display={"spinner"}
                      value={date}
                      onChange={handleDateChange}
                      minimumDate={new Date()}
                    />
                  )}
                </View>

                <Pressable
                  onPress={() => setShowMore(!showMore)}
                  style={[
                    styles.input,
                    {
                      alignItems: "center",
                      display: "flex",
                      flexDirection: "row",
                      justifyContent: "space-between",
                    },
                  ]}
                  disabled={disableMoreButton}
                >
                  <Text style={{ color: "#7A889A" }}>More Details</Text>
                  <Entypo
                    name={showMore ? "chevron-up" : "chevron-down"}
                    size={24}
                    color={disableMoreButton ? "#7A889A" : "#22007C"}
                  />
                </Pressable>

                {showMore && (
                  <View>
                    {/* SELECT PRIORITY */}
                    <View>
                      <Picker
                        selectedValue={formField.priority}
                        onValueChange={(itemValue, itemIndex) =>
                          setFormField({ ...formField, priority: itemValue })
                        }
                        style={[styles.input, { marginBottom: 20 }]}
                      >
                        {priorityTags.map((tag) => (
                          <Picker.Item
                            key={tag.id}
                            label={tag.name}
                            value={tag.name}
                            style={{ color: tag.color }}
                          />
                        ))}
                      </Picker>
                    </View>

                    {/* DESCRIPTION */}
                    <View>
                      <TextInput
                        value={formField?.description}
                        onChangeText={(text) =>
                          setFormField({ ...formField, description: text })
                        }
                        placeholder="Add notes/description"
                        style={[styles.input, { marginBottom: 10 }]}
                      />
                    </View>

                    <View>
                      <Text style={styles.label}>
                        Choose a color code for{" "}
                        {type.includes("task")
                          ? "task"
                          : type.includes("project")
                          ? "project"
                          : "reminder"}
                      </Text>
                      <View style={styles.colorPickerContainer}>
                        {colorOptions.map((color) => (
                          <TouchableOpacity
                            key={color}
                            style={[
                              styles.colorCircle,
                              {
                                backgroundColor: color,
                                borderWidth:
                                  formField.taskColorCode === color ? 2 : 0,
                                borderColor: "#000",
                              },
                            ]}
                            onPress={() =>
                              setFormField((prev) => ({
                                ...prev,
                                taskColorCode: color,
                              }))
                            }
                          />
                        ))}
                      </View>
                    </View>
                  </View>
                )}
              </View>

              {/* Submit Button */}
              <TouchableOpacity
                style={styles.submitButton}
                onPress={handleAddTask}
                disabled={disableSubmitButton}
                className="disabled:opacity-50"
              >
                <Text style={styles.submitText}>
                  Add{" "}
                  {type.includes("task")
                    ? "task"
                    : type.includes("project")
                    ? "project"
                    : "reminder"}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <>
        <Modal visible={showSuccessModal} animationType="slide" transparent>
          <View
            style={{
              flex: 1,
              justifyContent: "center",
              alignItems: "center",
              backgroundColor: "rgba(0, 0, 0, 0.5)",
            }}
          >
            <View className="flex-1 justify-center h-full w-full items-center">
              <View className="bg-white rounded-lg p-[32px] justify-center items-center">
                <Image source={ICONS.successIcon} />
                <Text className="text-[#22007C] text-xl font-semibold mt-5">
                  {type.includes("task")
                    ? "New task added!"
                    : type.includes("project")
                    ? "Project Added!"
                    : "Reminder Set!"}
                </Text>

                <TouchableOpacity
                  onPress={() => {
                    setShowSuccessModal(false);
                    router.back();
                  }}
                  className="bg-[#22007C] rounded-lg py-4 px-8 mt-5 w-3/5"
                >
                  <Text style={styles.submitText}>Done</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      </>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "white",
  },
  contentWrapper: {
    flex: 1,
    paddingHorizontal: 15,
    paddingTop: 20,
  },
  closeButtonWrapper: {
    alignItems: "flex-end",
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
  },
  formWrapper: {
    marginTop: 30,
    gap: 20,
  },
  label: {
    color: "#7A889A",
    marginBottom: 6,
  },
  input: {
    height: 50,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: "#F7F7F7",
    borderWidth: 1,
    borderColor: "#F7F7F7",
    fontSize: 16,
    color: "#000",
  },
  submitButton: {
    marginTop: 60,
    backgroundColor: "#22007C",
    paddingVertical: 17,
    borderRadius: 8,
    alignItems: "center",
  },
  submitText: {
    color: "white",
    fontWeight: "600",
    fontSize: 16,
  },
  colorPickerContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#F7F7F7",
    padding: 10,
    borderRadius: 8,
  },
  colorCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
  },
});
