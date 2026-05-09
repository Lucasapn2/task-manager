import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { getProgress } from "../../services/mission";


type Props = {
  mission: any;
  offset: number;
  navigation: any;
};

export default function MissionNode({ mission, offset, navigation }: Props) {
  const progress = getProgress(mission);

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() =>
        navigation.navigate("Mission", {
          mission,
        })
      }
      style={{
        marginLeft: offset,
        marginBottom: 70,
      }}>
      <View style={styles.container}>
        {/* RING */}

        <View style={styles.ring}>
          <View
            style={{
              width: 120,
              height: 120,
              borderRadius: 60,
              borderWidth: 10,
              borderColor: mission.color,
              justifyContent: "center",
              alignItems: "center",
            }}
          />

          {/* NODE */}

          <View
            style={[
              styles.node,
              {
                backgroundColor: mission.color,
              },
            ]}>
            <Text style={styles.emoji}>⭐</Text>
          </View>
        </View>

        {/* TITLE */}

        <Text style={styles.title}>{mission.title}</Text>

        {/* PROGRESS */}

        <Text style={styles.progress}>{progress}% completo</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
  },

  ring: {
    justifyContent: "center",
    alignItems: "center",
  },

  node: {
    position: "absolute",

    width: 90,
    height: 90,

    borderRadius: 45,

    justifyContent: "center",
    alignItems: "center",

    elevation: 8,
  },

  emoji: {
    fontSize: 36,
  },

  title: {
    marginTop: 15,
    fontSize: 20,
    fontWeight: "bold",
    color: "#222",
  },

  progress: {
    marginTop: 5,
    color: "#666",
  },
});
