import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const options = [
  { key: "Cheap", desc: "Stay conscious of costs", emoji: "💵" },
  { key: "Moderate", desc: "Keep cost on the average side", emoji: "💰" },
  { key: "Luxury", desc: "Don't worry about cost", emoji: "💸" },
];

export default function Budget() {
  const [selected, setSelected] = useState("");
  const router = useRouter();
  const params = useLocalSearchParams();

  const handleContinue = () => {
    if (!selected) return;

    router.push({
      pathname: "/review",
      params: {
        ...params,
        budget: selected,
      },
    } as any);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Budget</Text>
      <Text style={styles.subtitle}>Choose spending habits for your trip</Text>

      {options.map((opt) => (
        <TouchableOpacity
          key={opt.key}
          style={[styles.option, selected === opt.key && styles.optionSelected]}
          onPress={() => setSelected(opt.key)}
        >
          <View>
            <Text style={styles.optionTitle}>{opt.key}</Text>
            <Text style={styles.optionDesc}>{opt.desc}</Text>
          </View>
          <Text style={styles.emoji}>{opt.emoji}</Text>
        </TouchableOpacity>
      ))}

      <TouchableOpacity style={styles.button} onPress={handleContinue}>
        <Text style={styles.buttonText}>Continue</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, paddingTop: 60, backgroundColor: "#fff" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 8 },
  subtitle: { fontSize: 16, color: "#555", marginBottom: 20 },
  option: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    borderRadius: 12,
    backgroundColor: "#f5f5f5",
    marginBottom: 12,
  },
  optionSelected: {
    backgroundColor: "#e0e0f5",
    borderWidth: 1,
    borderColor: "#1a1a2e",
  },
  optionTitle: { fontWeight: "bold", fontSize: 16 },
  optionDesc: { color: "#666", marginTop: 4 },
  emoji: { fontSize: 24 },
  button: {
    backgroundColor: "#1a1a2e",
    padding: 16,
    borderRadius: 8,
    marginTop: 12,
  },
  buttonText: { color: "#fff", textAlign: "center", fontWeight: "600" },
});
