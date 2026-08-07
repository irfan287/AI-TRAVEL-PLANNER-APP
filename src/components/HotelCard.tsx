import { Image, StyleSheet, Text, View } from "react-native";

type HotelCardProps = {
  image: string;
  name: string;
  rating: string;
  price: string;
  address: string;
};

export default function HotelCard({
  image,
  name,
  rating,
  price,
  address,
}: HotelCardProps) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: image }} style={styles.image} />

      <View style={styles.content}>
        <Text style={styles.name}>{name}</Text>

        <Text style={styles.rating}>⭐ {rating}</Text>

        <Text style={styles.price}>💰 {price}</Text>

        <Text style={styles.address}>📍 {address}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 18,
    overflow: "hidden",
    elevation: 4,
    marginBottom: 18,
  },

  image: {
    width: "100%",
    height: 180,
  },

  content: {
    padding: 15,
  },

  name: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 8,
  },

  rating: {
    fontSize: 15,
    color: "#555",
    marginBottom: 6,
  },

  price: {
    fontSize: 15,
    color: "#555",
    marginBottom: 6,
  },

  address: {
    fontSize: 15,
    color: "#555",
  },
});
