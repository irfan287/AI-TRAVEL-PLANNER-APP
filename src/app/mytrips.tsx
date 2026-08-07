import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";

export default function MyTrips() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Trips</Text>
      <Text style={styles.subtitle}>No trips planned yet</Text>
      <Text style={styles.body}>
        Looks like it's time to plan a new travel experience! Get started below
      </Text>

      <TouchableOpacity style={styles.button} onPress={() => router.push("/search" as any)}>
        <Text style={styles.buttonText}>Start a new trip</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 24, backgroundColor: "#fff" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 16 },
  subtitle: { fontSize: 18, fontWeight: "600", marginBottom: 8 },
  body: { textAlign: "center", color: "#666", marginBottom: 24 },
  button: { backgroundColor: "#1a1a2e", paddingVertical: 14, paddingHorizontal: 32, borderRadius: 24 },
  buttonText: { color: "#fff", fontWeight: "600" },
});