import { StyleSheet, Text, View } from "react-native";

type DayPlanProps = {
  day: number;
  title: string;
  description: string;
};

export default function DayPlanCard({ day, title, description }: DayPlanProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.day}>Day {day}</Text>

      <Text style={styles.title}>{title}</Text>

      <Text style={styles.desc}>{description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 18,
    marginBottom: 18,
    elevation: 4,
  },

  day: {
    color: "#2563eb",
    fontWeight: "700",
    marginBottom: 8,
  },

  title: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 10,
  },

  desc: {
    color: "#666",
    lineHeight: 22,
  },
});
