import React, { useState, useCallback, useMemo } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Modal,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import ProgressRing from "../../components/ProgressRing/ProgressRing";
import TaskCheckIn from "../../components/TaskCheckIn/TaskCheckIn";
import {
  getProgress,
  handleTaskCheckin,
  deleteMission,
} from "../../services/mission";
import { styles } from "./style";

export default function MissionScreen({ route, navigation }: any) {
  const { mission } = route.params;
  const [, setRefresh] = useState(0);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  useFocusEffect(
    useCallback(() => {
      setRefresh((prev) => prev + 1);
    }, []),
  );

  const progress = getProgress(mission);
  const today = new Date().toISOString().split("T")[0];

  const handleTaskCheckinPress = (task: any) => {
    handleTaskCheckin(task);
    setRefresh((prev) => prev + 1);
  };

  const isCompletedToday = (task: any) => task.lastCheckin === today;

  const handleEditMission = () => {
    navigation.push("CreateMission", { mission });
  };

  const formattedDeadline = useMemo(() => {
    if (!mission.deadline) return null;
    const date = new Date(mission.deadline);
    return date.toLocaleDateString("pt-BR");
  }, [mission.deadline]);

  const daysUntilDeadline = useMemo(() => {
    if (!mission.deadline) return null;
    const deadline = new Date(mission.deadline);
    const today = new Date();
    const diffTime = deadline.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  }, [mission.deadline]);

  const getDeadlineStyle = () => {
    if (!daysUntilDeadline) return styles.deadlineSectionSafe;
    if (daysUntilDeadline <= 0) return styles.deadlineSectionUrgent;
    if (daysUntilDeadline <= 7) return styles.deadlineSectionWarning;
    return styles.deadlineSectionSafe;
  };

  const handleDeleteMission = () => {
    deleteMission(mission.id);
    setShowDeleteModal(false);
    navigation.goBack();
  };

  return (
    <ScrollView style={styles.container}>
      {/* HEADER */}

      <View
        style={[
          styles.header,
          {
            backgroundColor: mission.color,
          },
        ]}>
        <View style={styles.headerTop}>
          <Text style={styles.title}>{mission.title}</Text>
          <View style={{ flexDirection: "row", gap: 8 }}>
            <TouchableOpacity
              onPress={handleEditMission}
              style={styles.editButton}>
              <Ionicons name="pencil" size={24} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setShowDeleteModal(true)}
              style={styles.deleteButton}>
              <Ionicons name="trash" size={24} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>

        {/* RING */}

        <View style={styles.ringWrapper}>
          <View
            style={{
              width: 120,
              height: 120,
              borderRadius: 60,
              borderWidth: 10,
              borderColor: "#fff",
            }}
          />

          <View style={styles.center}>
            <Text style={styles.percent}>{progress}%</Text>
          </View>
        </View>
      </View>

      {/* INFO */}

      <View style={styles.infoCard}>
        <Text style={styles.info}>{mission.tasks.length} tarefas</Text>
        <Text style={styles.info}>{progress}% completo hoje</Text>
      </View>

      {/* DEADLINE */}

      {mission.deadline && daysUntilDeadline !== null && (
        <View style={[styles.deadlineSection, getDeadlineStyle()]}>
          <Ionicons name="calendar" size={24} color="#fff" />
          <View style={{ marginLeft: 12, flex: 1 }}>
            <Text style={styles.deadlineLabelText}>Prazo:</Text>
            <Text style={styles.deadlineDate}>{formattedDeadline}</Text>
            <Text style={styles.deadlineDaysText}>
              {daysUntilDeadline > 0
                ? `${daysUntilDeadline} dia${daysUntilDeadline === 1 ? "" : "s"} restante${daysUntilDeadline === 1 ? "" : "s"}`
                : "⚠️ Vencido"}
            </Text>
          </View>
        </View>
      )}

      {/* OBJETIVO */}

      <Text style={styles.section}>Objetivo</Text>

      <View style={styles.objectiveCard}>
        <Text style={styles.objectiveText}>
          {mission.objective || "Nenhum objetivo adicionado"}
        </Text>
      </View>

      {/* TAREFAS */}

      <Text style={styles.section}>Tarefas do Dia</Text>

      <View style={styles.tasks}>
        {mission.tasks.length > 0 ? (
          mission.tasks.map((task: any) => (
            <TaskCheckIn
              key={task.id}
              task={task}
              onCheckin={handleTaskCheckinPress}
              isCompletedToday={isCompletedToday(task)}
            />
          ))
        ) : (
          <Text style={styles.emptyText}>Nenhuma tarefa adicionada</Text>
        )}
      </View>

      {/* DELETE CONFIRMATION MODAL */}
      <Modal
        visible={showDeleteModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowDeleteModal(false)}>
        <View style={styles.confirmModal}>
          <View style={styles.confirmModalContent}>
            <Text style={styles.confirmModalIcon}>⚠️</Text>
            <Text style={styles.confirmModalTitle}>Deletar Missão?</Text>
            <Text style={styles.confirmModalText}>
              Tem certeza que deseja deletar "{mission.title}"? Esta ação não
              pode ser desfeita.
            </Text>
            <View style={styles.confirmModalButtons}>
              <TouchableOpacity
                style={[
                  styles.confirmModalButton,
                  styles.confirmModalButtonCancel,
                ]}
                onPress={() => setShowDeleteModal(false)}>
                <Text
                  style={[
                    styles.confirmModalButtonText,
                    styles.confirmModalButtonTextCancel,
                  ]}>
                  Cancelar
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.confirmModalButton,
                  styles.confirmModalButtonDelete,
                ]}
                onPress={handleDeleteMission}>
                <Text
                  style={[
                    styles.confirmModalButtonText,
                    styles.confirmModalButtonTextDelete,
                  ]}>
                  Deletar
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}
