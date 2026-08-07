import { Image, StyleSheet, Text, View } from "react-native";

type HeroBannerProps = {
  image: string;
  destination: string;
  dates: string;
  travelers: string;
  budget: string;
};

export default function HeroBanner({
  image,
  destination,
  dates,
  travelers,
  budget,
}: HeroBannerProps) {
  return (
    <View style={styles.container}>
      <Image source={{ uri: image }} style={styles.image} />

      <View style={styles.overlay}>
        <Text style={styles.destination}>{destination}</Text>

        <Text style={styles.info}>
          📅 {dates}
        </Text>

        <Text style={styles.info}>
          👥 {travelers}
        </Text>

        <Text style={styles.info}>
          💰 {budget}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 20,
    overflow: "hidden",
    marginBottom: 20,
    backgroundColor: "#fff",
    elevation: 5,
  },

  image: {
    width: "100%",
    height: 240,
  },

  overlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,

    backgroundColor: "rgba(0,0,0,0.45)",

    padding: 20,
  },

  destination: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 10,
  },

  info: {
    color: "#fff",
    fontSize: 16,
    marginTop: 4,
  },
});