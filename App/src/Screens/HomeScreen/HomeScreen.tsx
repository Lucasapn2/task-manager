import React, { useState, useCallback } from "react";

import { View, ScrollView, TouchableOpacity } from "react-native";

import { Ionicons } from "@expo/vector-icons";

import { useFocusEffect } from "@react-navigation/native";

import { styles } from "./style";

import MissionNode from "../../components/MissionNode/MissionNode";
import Header from "../../components/Header/Header";

import { missions } from "../../services/mission";

export default function HomeScreen({ navigation }: any) {
  const [, setRefresh] = useState(0);

  const offsets = [0, 40, -20, 30, -10];

  useFocusEffect(
    useCallback(() => {
      setRefresh((prev) => prev + 1);
    }, []),
  );

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <Header />

      {/* MAPA */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.map}>
        {missions.map((mission, index) => (
          <MissionNode
            key={mission.id}
            mission={mission}
            offset={offsets[index % offsets.length]}
            navigation={navigation}
          />
        ))}
      </ScrollView>

      {/* BOTÃO FLUTUANTE */}
      <TouchableOpacity
        style={styles.fab}
        activeOpacity={0.8}
        onPress={() => navigation.navigate("CreateMission")}>
        <Ionicons name="add" size={32} color="white" />
      </TouchableOpacity>
    </View>
  );
}
