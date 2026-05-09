import React from "react";

import {
  View,
  Text,
  StyleSheet,
} from "react-native";

type Props = {
  task: any;
};

export default function TaskCard({
  task,
}: Props) {
  const icon =
    task.status === "done"
      ? "✅"
      : task.status === "doing"
      ? "🔄"
      : "⬜";

  return (
    <View style={styles.card}>
      <Text style={styles.text}>
        {icon} {task.title}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",

    padding: 18,

    borderRadius: 18,

    marginBottom: 14,

    elevation: 2,
  },

  text: {
    fontSize: 16,
    color: "#333",
  },
});