import React, { useState, useMemo } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  FlatList,
  Modal,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";

import { missions, Task, updateMission } from "../../services/mission";
import { styles } from "./style";

const COLORS = ["#58cc02", "#FF6B6B", "#4ECDC4", "#45B7D1", "#FFA07A"];

// função de cor aleatória
const getRandomColor = () => {
  return COLORS[Math.floor(Math.random() * COLORS.length)];
};

export default function CreateMissionScreen({ navigation, route }: any) {
  const editingMission = route?.params?.mission;
  const isEditing = !!editingMission;

  const [form, setForm] = useState({
    title: editingMission?.title || "",
    objective: editingMission?.objective || "",
    tasks: editingMission?.tasks || ([] as Task[]),
    newTaskName: "",
    deadline: editingMission?.deadline
      ? new Date(editingMission.deadline)
      : new Date(),
  });

  const [showDatePicker, setShowDatePicker] = useState(false);
  const [tempDate, setTempDate] = useState(form.deadline);

  const handleDateChange = (event: any, selectedDate: any) => {
    if (selectedDate) {
      setTempDate(selectedDate);
    }
  };

  const handleConfirmDate = () => {
    setForm({ ...form, deadline: tempDate });
    setShowDatePicker(false);
  };

  const handleAddTask = () => {
    if (!form.newTaskName.trim()) return;

    const newTask: Task = {
      id: Date.now().toString(),
      name: form.newTaskName,
      streak: 0,
      lastCheckin: null,
    };

    setForm({
      ...form,
      tasks: [...form.tasks, newTask],
      newTaskName: "",
    });
  };

  const handleRemoveTask = (taskId: string) => {
    setForm({
      ...form,
      tasks: form.tasks.filter((t: Task) => t.id !== taskId),
    });
  };

  const handleCreateMission = () => {
    if (!form.title.trim() || form.tasks.length === 0) return;
    if (isEditing) {
      const deadlineString = form.deadline.toISOString().split("T")[0];
      updateMission(editingMission.id, {
        title: form.title,
        objective: form.objective,
        tasks: form.tasks,
        deadline: deadlineString,
      });
    } else {
      const newMission = {
        id: Date.now().toString(),
        title: form.title,
        objective: form.objective,
        color: getRandomColor(),
        tasks: form.tasks,
        deadline: form.deadline.toISOString().split("T")[0],
      };

      missions.push(newMission);
    }

    navigation.goBack();
  };

  const isValid = form.title.trim() && form.tasks.length > 0;

  const formattedDeadline = useMemo(() => {
    return form.deadline.toLocaleDateString("pt-BR");
  }, [form.deadline]);

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 60 : 80}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>
          {isEditing ? "Editar Missão" : "Nova Missão"}
        </Text>

        <TextInput
          placeholder="Nome da missão"
          placeholderTextColor="#999"
          value={form.title}
          onChangeText={(text) => setForm({ ...form, title: text })}
          style={styles.input}
        />

        <TextInput
          placeholder="Objetivo"
          placeholderTextColor="#999"
          value={form.objective}
          onChangeText={(text) => setForm({ ...form, objective: text })}
          style={[styles.input, styles.textArea]}
          multiline
        />

        {/* DEADLINE SECTION */}
        <View style={styles.deadlineContainer}>
          <Text style={styles.sectionTitle}>Prazo</Text>
          <TouchableOpacity
            style={styles.deadlineButton}
            onPress={() => {
              setTempDate(form.deadline);
              setShowDatePicker(true);
            }}>
            <View style={{ flex: 1 }}>
              <Text style={styles.deadlineText}>Selecionar data:</Text>
              <Text style={styles.deadlineDate}>{formattedDeadline}</Text>
            </View>
            <Ionicons name="calendar" size={24} color="#58cc02" />
          </TouchableOpacity>
        </View>

        {/* DATE PICKER MODAL */}
        <Modal
          visible={showDatePicker}
          transparent
          animationType="slide"
          onRequestClose={() => setShowDatePicker(false)}>
          <View style={styles.datePickerModal}>
            <View style={styles.datePickerModalContent}>
              <View style={styles.datePickerModalHeader}>
                <Text style={styles.datePickerModalTitle}>
                  Selecionar Prazo
                </Text>
                <TouchableOpacity onPress={() => setShowDatePicker(false)}>
                  <Ionicons name="close" size={28} color="#fff" />
                </TouchableOpacity>
              </View>

              <View style={{ paddingHorizontal: 20, paddingTop: 20 }}>
                <DateTimePicker
                  value={tempDate}
                  mode="date"
                  display="spinner"
                  onChange={handleDateChange}
                  textColor="#fff"
                />
              </View>

              <View style={styles.datePickerModalFooter}>
                <TouchableOpacity
                  style={[
                    styles.datePickerModalButton,
                    styles.datePickerModalButtonCancel,
                  ]}
                  onPress={() => setShowDatePicker(false)}>
                  <Text style={styles.datePickerModalButtonText}>Cancelar</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.datePickerModalButton,
                    styles.datePickerModalButtonConfirm,
                  ]}
                  onPress={handleConfirmDate}>
                  <Text style={styles.datePickerModalButtonText}>
                    Confirmar
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>

        <Text style={styles.sectionTitle}>Tarefas</Text>

        <View style={styles.taskInputContainer}>
          <TextInput
            placeholder="Nome da tarefa"
            placeholderTextColor="#999"
            value={form.newTaskName}
            onChangeText={(text) => setForm({ ...form, newTaskName: text })}
            style={styles.taskInput}
          />

          <TouchableOpacity
            style={styles.addTaskButton}
            onPress={handleAddTask}
            activeOpacity={0.7}>
            <Ionicons name="add" size={28} color="white" />
          </TouchableOpacity>
        </View>

        {form.tasks.length > 0 && (
          <FlatList
            data={form.tasks}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
            renderItem={({ item }) => (
              <View style={styles.taskItem}>
                <Text style={styles.taskItemText}>{item.name}</Text>

                <TouchableOpacity
                  onPress={() => handleRemoveTask(item.id)}
                  style={styles.removeTaskButton}>
                  <Ionicons name="close" size={20} color="white" />
                </TouchableOpacity>
              </View>
            )}
          />
        )}

        <TouchableOpacity
          style={[styles.button, !isValid && styles.buttonDisabled]}
          activeOpacity={0.8}
          onPress={handleCreateMission}
          disabled={!isValid}>
          <Text style={styles.buttonText}>
            {isEditing ? "Salvar Edições" : "Criar missão"}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
