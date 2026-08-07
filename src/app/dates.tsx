import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Calendar } from "react-native-calendars";

export default function Dates() {
  const [startDate, setStartDate] = useState<number | null>(null);
  const [endDate, setEndDate] = useState<number | null>(null);
  const router = useRouter();
  const { destination, travelers } = useLocalSearchParams();

  const daysInMonth = 31; // simplified for now — real calendar logic comes later
  const monthLabel = "August 2026";

  const markedDates: any = {};

  if (startDate && endDate) {
    for (let i = startDate; i <= endDate; i++) {
      const date = `2026-08-${String(i).padStart(2, "0")}`;

      markedDates[date] = {
        color: "#A7F3D0",
        textColor: "#000",
      };
    }

    markedDates[`2026-08-${String(startDate).padStart(2, "0")}`] = {
      startingDay: true,
      color: "#16A34A",
      textColor: "#fff",
    };

    markedDates[`2026-08-${String(endDate).padStart(2, "0")}`] = {
      endingDay: true,
      color: "#16A34A",
      textColor: "#fff",
    };
  }

  const handleDayPress = (day: number) => {
    console.log("Pressed Day:", day);

    if (!startDate || (startDate && endDate)) {
      setStartDate(day);
      setEndDate(null);
    } else if (day >= startDate) {
      setEndDate(day);
    } else {
      setStartDate(day);
    }
  };

  const handleContinue = () => {
    console.log(startDate, endDate);
    if (!startDate || !endDate) return;
    router.push({
      pathname: "/budget",
      params: { destination, travelers, startDate, endDate },
    } as any);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Travel Dates</Text>
      <Text style={styles.month}>{monthLabel}</Text>

      {/* <ScrollView contentContainerStyle={styles.grid}>
        {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) => {
          const isSelected =
            day === startDate ||
            day === endDate ||
            (startDate && endDate && day > startDate && day < endDate);
          return (
            <TouchableOpacity
              key={day}
              style={[styles.day, isSelected ? styles.daySelected : null]}
              onPress={() => handleDayPress(day)}
            >
              <Text
                style={isSelected ? styles.dayTextSelected : styles.dayText}
              >
                {day}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView> */}

      <Calendar
        markingType="period"
        markedDates={markedDates}
        onDayPress={(day) => {
          const dayNumber = Number(day.day);
          handleDayPress(dayNumber);
        }}
      />

      <TouchableOpacity style={styles.button} onPress={handleContinue}>
        <Text style={styles.buttonText}>Continue</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, paddingTop: 60, backgroundColor: "#fff" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 8 },
  month: { fontSize: 16, color: "#555", marginBottom: 16 },
  grid: { flexDirection: "row", flexWrap: "wrap" },
  day: {
    width: 44,
    height: 44,
    justifyContent: "center",
    alignItems: "center",
    margin: 4,
    borderRadius: 22,
  },
  daySelected: { backgroundColor: "#1a1a2e" },
  dayText: { color: "#333" },
  dayTextSelected: { color: "#fff", fontWeight: "600" },
  button: {
    backgroundColor: "#1a1a2e",
    padding: 16,
    borderRadius: 8,
    marginTop: 24,
  },
  buttonText: { color: "#fff", textAlign: "center", fontWeight: "600" },
});
