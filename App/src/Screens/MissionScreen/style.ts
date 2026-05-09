import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f7f7f7",
  },

  header: {
    paddingTop: 80,
    paddingBottom: 50,

    alignItems: "center",

    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },

  title: {
    color: "#fff",
    fontSize: 30,
    fontWeight: "bold",
  },

  ringWrapper: {
    marginTop: 30,

    justifyContent: "center",
    alignItems: "center",
  },

  center: {
    position: "absolute",
  },

  percent: {
    color: "#fff",
    fontSize: 26,
    fontWeight: "bold",
  },

  infoCard: {
    backgroundColor: "#fff",

    margin: 20,
    padding: 20,

    borderRadius: 20,

    elevation: 3,
  },

  info: {
    marginBottom: 12,

    color: "#444",
    fontSize: 16,
  },

  section: {
    marginHorizontal: 20,
    marginBottom: 20,

    fontSize: 24,
    fontWeight: "bold",
  },

  tasks: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },

  objectiveCard: {
    backgroundColor: "#fff",
    margin: 20,
    padding: 20,
    borderRadius: 20,
    elevation: 3,
  },

  objectiveText: {
    color: "#444",
    fontSize: 16,
    lineHeight: 24,
  },

  emptyText: {
    color: "#999",
    fontSize: 14,
    textAlign: "center",
    marginVertical: 20,
  },

  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    paddingHorizontal: 20,
    marginBottom: 20,
  },

  editButton: {
    padding: 8,
  },

  deadlineSection: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 20,
    paddingHorizontal: 18,
    paddingVertical: 16,
    borderRadius: 16,
    marginBottom: 20,
    elevation: 3,
  },

  deadlineSectionUrgent: {
    backgroundColor: "#FF6B6B",
  },

  deadlineSectionWarning: {
    backgroundColor: "#FFA07A",
  },

  deadlineSectionSafe: {
    backgroundColor: "#58cc02",
  },

  deadlineLabelText: {
    color: "#fff",
    fontSize: 13,
    marginRight: 8,
    fontWeight: "500",
  },

  deadlineDate: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "bold",
  },

  deadlineDaysText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
    marginTop: 2,
  },

  deleteButton: {
    padding: 8,
  },

  confirmModal: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },

  confirmModalContent: {
    backgroundColor: "#fff",
    borderRadius: 24,
    paddingHorizontal: 24,
    paddingVertical: 28,
    width: "100%",
    alignItems: "center",
  },

  confirmModalIcon: {
    fontSize: 56,
    marginBottom: 16,
  },

  confirmModalTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 12,
    textAlign: "center",
  },

  confirmModalText: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    marginBottom: 28,
    lineHeight: 24,
  },

  confirmModalButtons: {
    flexDirection: "row",
    gap: 12,
    width: "100%",
  },

  confirmModalButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },

  confirmModalButtonCancel: {
    backgroundColor: "#e0e0e0",
  },

  confirmModalButtonDelete: {
    backgroundColor: "#FF6B6B",
  },

  confirmModalButtonText: {
    fontSize: 16,
    fontWeight: "bold",
  },

  confirmModalButtonTextCancel: {
    color: "#333",
  },

  confirmModalButtonTextDelete: {
    color: "#fff",
  },
});
