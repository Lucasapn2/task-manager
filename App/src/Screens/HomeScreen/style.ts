import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,

    backgroundColor: "#3a3b3d",

    position: "relative",
  },

  header: {
    backgroundColor: "#58cc02",

    paddingTop: 70,
    paddingBottom: 30,
    paddingHorizontal: 25,

    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },

  small: {
    color: "#dff6d0",

    fontWeight: "bold",

    fontSize: 12,
  },

  title: {
    color: "#fff",

    fontSize: 32,

    fontWeight: "bold",

    marginTop: 5,
  },

  map: {
    paddingTop: 40,

    paddingBottom: 160,

    alignItems: "center",
  },

  fab: {
    position: "absolute",

    right: 25,

    bottom: 40,

    width: 72,
    height: 72,

    borderRadius: 36,

    backgroundColor: "#0c2ec5",

    justifyContent: "center",
    alignItems: "center",

    elevation: 12,

    zIndex: 999,
  },

  fabText: {
    color: "#fff",

    fontSize: 42,

    fontWeight: "bold",

    marginTop: -2,
  },
});
