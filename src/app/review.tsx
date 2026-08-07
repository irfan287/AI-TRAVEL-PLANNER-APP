import { useLocalSearchParams, useRouter } from "expo-router";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function Review() {
  const router = useRouter();
  const params = useLocalSearchParams();

  const { destination, travelers, startDate, endDate, budget } = params;

  const handleGenerateTrip = () => {
    router.push({
      pathname: "/loading",
      params,
    } as any);
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 40 }}
    >
      <Text style={styles.title}>Review Your Trip</Text>

      <Text style={styles.subtitle}>
        Please verify all the details before generating your AI itinerary.
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>📍 Destination</Text>
        <Text style={styles.value}>{destination || "Not Selected"}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>👥 Travelers</Text>
        <Text style={styles.value}>{travelers || "Not Selected"}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>📅 Travel Dates</Text>
        <Text style={styles.value}>
          {startDate || "N/A"} - {endDate || "N/A"}
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>💰 Budget</Text>
        <Text style={styles.value}>{budget || "Not Selected"}</Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={handleGenerateTrip}>
        <Text style={styles.buttonText}>Generate AI Trip</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    padding: 24,
    paddingTop: 60,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1a1a2e",
  },

  subtitle: {
    fontSize: 16,
    color: "#666",
    marginTop: 8,
    marginBottom: 30,
  },

  card: {
    backgroundColor: "#f5f5f5",
    borderRadius: 14,
    padding: 18,
    marginBottom: 18,
  },

  label: {
    fontSize: 15,
    color: "#666",
    marginBottom: 8,
  },

  value: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1a1a2e",
  },

  button: {
    backgroundColor: "#1a1a2e",
    padding: 18,
    borderRadius: 12,
    marginTop: 20,
  },

  buttonText: {
    color: "#ffffff",
    fontWeight: "bold",
    fontSize: 17,
    textAlign: "center",
  },
});
