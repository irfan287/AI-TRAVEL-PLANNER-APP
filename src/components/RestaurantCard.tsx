import { Image, StyleSheet, Text, View } from "react-native";

type RestaurantProps = {
  image: string;
  name: string;
  cuisine: string;
  rating: string;
  price: string;
};

export default function RestaurantCard({
  image,
  name,
  cuisine,
  rating,
  price,
}: RestaurantProps) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: image }} style={styles.image} />

      <View style={styles.content}>
        <Text style={styles.name}>{name}</Text>

        <Text style={styles.info}>🍽 {cuisine}</Text>

        <Text style={styles.info}>⭐ {rating}</Text>

        <Text style={styles.info}>💰 {price}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 18,
    overflow: "hidden",
    marginBottom: 18,
    elevation: 4,
  },

  image: {
    width: "100%",
    height: 170,
  },

  content: {
    padding: 15,
  },

  name: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 8,
  },

  info: {
    color: "#555",
    marginBottom: 5,
  },
});