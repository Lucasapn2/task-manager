import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Task } from "../../services/mission";

type Props = {
  task: Task;
  onCheckin: (task: Task) => void;
  isCompletedToday: boolean;
};

export default function TaskCheckIn({
  task,
  onCheckin,
  isCompletedToday,
}: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.taskName}>{task.name}</Text>
        <View style={styles.streakContainer}>
          <Text style={styles.streakText}>🔥 {task.streak} dias</Text>
          {task.lastCheckin && (
            <Text style={styles.lastCheckinText}>
              Última: {formatDate(task.lastCheckin)}
            </Text>
          )}
        </View>
      </View>

      <TouchableOpacity
        style={[styles.button, isCompletedToday && styles.buttonCompleted]}
        onPress={() => onCheckin(task)}
        disabled={isCompletedToday}>
        <Text style={styles.buttonText}>
          {isCompletedToday ? "✓ Feito" : "Check-in"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  if (dateString === today.toISOString().split("T")[0]) {
    return "Hoje";
  }

  if (dateString === yesterday.toISOString().split("T")[0]) {
    return "Ontem";
  }

  return date.toLocaleDateString("pt-BR");
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#fff",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
  },

  content: {
    flex: 1,
  },

  taskName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#222",
    marginBottom: 4,
  },

  streakContainer: {
    gap: 6,
  },

  streakText: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#ff6b35",
  },

  lastCheckinText: {
    fontSize: 12,
    color: "#999",
  },

  button: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: "#58cc02",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },

  buttonCompleted: {
    backgroundColor: "#d0d0d0",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 13,
  },
});
