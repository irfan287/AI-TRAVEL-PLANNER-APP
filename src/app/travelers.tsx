import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const options = [
  { key: "Just Me", desc: "A sole traveler in exploration", emoji: "✈️" },
  { key: "A Couple", desc: "Two travelers in tandem", emoji: "🥂" },
  { key: "Family", desc: "A group of fun loving adventurers", emoji: "🏡" },
  { key: "Friends", desc: "A bunch of thrill-seekers", emoji: "⛵" },
];

export default function Travelers() {
  const [selected, setSelected] = useState("");
  const router = useRouter();
  const { destination } = useLocalSearchParams();

  const handleContinue = () => {
    if (!selected) return;
    router.push({
      pathname: "/dates",
      params: { destination, travelers: selected },
    } as any);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Who's Traveling</Text>
      <Text style={styles.subtitle}>Choose your travelers</Text>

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
