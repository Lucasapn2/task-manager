import { StyleSheet } from "react-native";
export const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",

    backgroundColor: "#0b497c",
    paddingTop: 70,
    paddingBottom: 30,
    paddingHorizontal: 25,

    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },

  headerSmall: {
    color: "#dff6d0",
    fontWeight: "bold",
    fontSize: 12,
  },

  headerTitle: {
    color: "#fff",
    fontSize: 32,
    fontWeight: "bold",
    marginTop: 5,
  },
});
