import { View, Text } from "react-native";
import React from "react";
import Header from "@/components/Header";
import { Calendar, CalendarList, Agenda } from "react-native-calendars";
import { SafeAreaView } from "react-native-safe-area-context";

const CalendarScreen = () => {
  const [menuVisible, setMenuVisible] = React.useState(false);

  // Toggle menu visibility
  const toggleMenu = () => {
    setMenuVisible(!menuVisible);
  };
  return (
    <SafeAreaView className="h-full flex-1">
      <Header name="blaq" title="Calendar" onMenuPress={toggleMenu} />
      <View className="flex-1">
        <Calendar
          style={{
            borderBottomWidth: 1,
            borderBottomColor: "#E0E0E0",
            height: "100%",
          }}
          theme={{
            backgroundColor: "#ffffff",
            calendarBackground: "#ffffff",
            textSectionTitleColor: "#000000",
            selectedDayBackgroundColor: "#22007C",
            todayTextColor: "#22007C",
            dayTextColor: "#000000",
            textDisabledColor: "#d9e1e8",
            monthTextColor: "#1B1B1B",
            // monthtextfontSize: 19,
            textMonthFontSize: 19,
            // dayfontWeight: "bold",
            textDayFontWeight: "bold",
          }}
          markingType={"period"}
          markedDates={{
            "2025-05-16": {
              selected: true,
              marked: true,
              // selectedDotColor: "#22007C",
              selectedColor: "#22007C",
            },
            "2023-05-17": { marked: true },
            "2023-05-18": { disabled: true, disableTouchEvent: true },
          }}
          // horizontal={true}
          pagingEnabled={true}
        />
      </View>
    </SafeAreaView>
  );
};

export default CalendarScreen;
