import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  Dimensions,
  Pressable,
  Image,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

export interface MenuItem {
  id: number | string;
  name: string;
  subtitle?: string;
  disabled?: boolean;
  icon?: any;
  badge?: string | number;
}

interface MenuItemProps {
  item: MenuItem;
  isLast?: boolean;
  onPress: () => void;
  showChevron?: boolean;
}

interface MenuModalProps {
  isVisible: boolean;
  onClose: () => void;
  onItemPress: (item: MenuItem) => void;
  showHandle: boolean;
  bottomOffset: number;
  menuItems: MenuItem[];
  showChevron?: boolean;
}

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const MODAL_WIDTH = SCREEN_WIDTH * 0.85; // Modal takes 85% of screen width
const HORIZONTAL_MARGIN = (SCREEN_WIDTH - MODAL_WIDTH) / 2;

const MenuModal = ({
  isVisible,
  onClose,
  menuItems,
  onItemPress,
  showHandle = true,
  bottomOffset = 30,
  showChevron = true,
}: MenuModalProps) => {
  const slideAnim = useRef(
    new Animated.Value(Dimensions.get("window").height)
  ).current;
  const backdropOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (isVisible) {
      // Animate in
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(backdropOpacity, {
          toValue: 0.5,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      // Animate out
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: Dimensions.get("window").height,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(backdropOpacity, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [isVisible]);

  const handleItemPress = (item: any) => {
    onClose(); // Close modal first
    if (onItemPress) {
      onItemPress(item); // Then handle the item press
    }
  };

  if (!isVisible) return null;

  return (
    <View
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
        zIndex: 9999,
      }}
    >
      {/* Backdrop */}
      <Animated.View
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 0,
          bottom: 0,
          backgroundColor: "black",
          opacity: backdropOpacity,
        }}
      >
        <Pressable style={{ flex: 1 }} onPress={onClose} />
      </Animated.View>

      {/* Modal Content */}
      <Animated.View
        style={{
          position: "absolute",
          left: HORIZONTAL_MARGIN,
          right: HORIZONTAL_MARGIN,
          bottom: bottomOffset, // Position above tab bar
          width: MODAL_WIDTH,
          backgroundColor: "white",
          borderRadius: 20,
          transform: [{ translateY: slideAnim }],
          paddingVertical: 16,
          paddingHorizontal: 24,
          // minHeight: 250,
          minHeight: menuItems.length * 60 + (showHandle ? 60 : 32),
          // Shadow for floating effect
          shadowColor: "#000",
          shadowOffset: {
            width: 0,
            height: 4,
          },
          shadowOpacity: 0.25,
          shadowRadius: 8,
          elevation: 10,
        }}
      >
        {showHandle && (
          <View
            style={{ width: "100%", alignItems: "center", marginBottom: 24 }}
          >
            <View
              style={{
                width: 40,
                height: 4,
                backgroundColor: "#E0E0E0",
                borderRadius: 2,
              }}
            />
          </View>
        )}

        {/* Menu Items */}
        {menuItems.map((item, index) => (
          <MenuItem
            key={item.id || index}
            item={item}
            onPress={() => handleItemPress(item)}
            isLast={index === menuItems.length - 1}
            showChevron={showChevron}
          />
        ))}
      </Animated.View>
    </View>
  );
};

// Menu Item Component
const MenuItem = ({
  // icon,
  // title,
  item,
  onPress,
  isLast = false,
  showChevron = true,
}: MenuItemProps) => {
  return (
    <TouchableOpacity
      style={{
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 16,
        borderBottomWidth: isLast ? 0 : 1,
        borderBottomColor: "#F0F0F0",
      }}
      onPress={onPress}
    >
      <View style={{ marginRight: 16 }}>
        <Image
          source={item.icon}
          style={{ width: 24, height: 24 }}
          resizeMode="contain"
        />
      </View>
      <Text style={{ fontSize: 16, color: "#000000", flex: 1 }}>
        {item.name}
      </Text>
      {showChevron && (
        <MaterialIcons name="chevron-right" size={24} color="#BBBBBB" />
      )}
    </TouchableOpacity>
  );
};

export default MenuModal;
