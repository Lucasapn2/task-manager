import React from "react";
import { View, Text } from "react-native";
import { styles } from "./style";

import NotificationButton from "../Notification/Notification";

export default function Header() {
  return (
    <View style={styles.header}>
      <View>
        <Text style={styles.headerTitle}>Missões</Text>

        <Text style={styles.headerSmall}>Sua Jornada</Text>
      </View>

      <NotificationButton />
    </View>
  );
}
