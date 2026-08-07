import { StyleSheet, Text, View } from "react-native";

type TripSummaryProps = {
  destination: string;
  dates: string;
  travelers: string;
  budget: string;
};

export default function TripSummaryCard({
  destination,
  dates,
  travelers,
  budget,
}: TripSummaryProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.heading}>Trip Summary</Text>

      <View style={styles.row}>
        <Text style={styles.label}>📍 Destination</Text>
        <Text style={styles.value}>{destination}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>📅 Travel Dates</Text>
        <Text style={styles.value}>{dates}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>👥 Travelers</Text>
        <Text style={styles.value}>{travelers}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>💰 Budget</Text>
        <Text style={styles.value}>{budget}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 18,
    padding: 18,
    marginBottom: 20,
    elevation: 3,
  },

  heading: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 18,
    color: "#111827",
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 14,
  },

  label: {
    fontSize: 16,
    color: "#6B7280",
    fontWeight: "500",
  },

  value: {
    fontSize: 16,
    color: "#111827",
    fontWeight: "700",
  },
});