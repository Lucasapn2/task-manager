import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#3a3b3d",
  },

  content: {
    flexGrow: 1,
    justifyContent: "flex-start",
    padding: 25,
  },

  title: {
    color: "#fff",
    fontSize: 34,
    fontWeight: "bold",
    marginBottom: 25,
  },

  input: {
    backgroundColor: "#4a4b4d",
    color: "#fff",
    height: 60,
    borderRadius: 18,
    paddingHorizontal: 20,
    marginBottom: 20,
    fontSize: 16,
  },

  textArea: {
    height: 100,
    paddingTop: 15,
    textAlignVertical: "top",
  },

  sectionTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
    marginTop: 10,
  },

  taskInputContainer: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 15,
  },

  taskInput: {
    flex: 1,
    backgroundColor: "#4a4b4d",
    color: "#fff",
    height: 50,
    borderRadius: 12,
    paddingHorizontal: 15,
    fontSize: 14,
  },

  addTaskButton: {
    backgroundColor: "#58cc02",
    width: 50,
    height: 50,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },

  addTaskButtonText: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
  },

  taskItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#58cc02",
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 10,
    marginBottom: 10,
  },

  taskItemText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "500",
    flex: 1,
  },

  removeTaskButton: {
    padding: 5,
  },

  removeTaskButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },

  colorPicker: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 25,
  },

  colorOption: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: "transparent",
  },

  colorOptionSelected: {
    borderColor: "#fff",
  },

  button: {
    backgroundColor: "#58cc02",
    height: 60,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
  },

  buttonDisabled: {
    backgroundColor: "#999",
    opacity: 0.5,
  },

  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },

  deadlineContainer: {
    marginBottom: 20,
  },

  deadlineButton: {
    backgroundColor: "#4a4b4d",
    borderRadius: 12,
    padding: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  deadlineText: {
    color: "#fff",
    fontSize: 16,
  },

  deadlineDate: {
    color: "#58cc02",
    fontSize: 16,
    fontWeight: "bold",
  },

  datePickerContainer: {
    backgroundColor: "#4a4b4d",
    borderRadius: 12,
    padding: 15,
    marginBottom: 20,
  },

  datePickerModal: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    justifyContent: "flex-end",
  },

  datePickerModalContent: {
    backgroundColor: "#3a3b3d",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingBottom: 30,
  },

  datePickerModalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#4a4b4d",
  },

  datePickerModalTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },

  datePickerModalFooter: {
    flexDirection: "row",
    gap: 10,
    paddingHorizontal: 20,
    paddingTop: 15,
  },

  datePickerModalButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },

  datePickerModalButtonCancel: {
    backgroundColor: "#4a4b4d",
  },

  datePickerModalButtonConfirm: {
    backgroundColor: "#58cc02",
  },

  datePickerModalButtonText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#fff",
  },
});
