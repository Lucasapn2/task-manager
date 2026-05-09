import React from "react";
import { TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";

export default function NotificationButton() {
  const navigation = useNavigation<any>();

  return (
    <TouchableOpacity onPress={() => navigation.navigate("Notification")}>
      <Ionicons name="notifications-outline" size={30} color="white" />
    </TouchableOpacity>
  );
}
