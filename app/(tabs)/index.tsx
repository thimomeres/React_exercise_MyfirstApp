import { StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Halo Timo 👋</Text>
      <Text style={styles.paragraf}>Not me Only God 🚀</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 20,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f0f8ff",
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "blue",
    marginBottom: 12,
  },
  paragraf: {
    fontSize: 20,
    color: "gray",
  },
});
