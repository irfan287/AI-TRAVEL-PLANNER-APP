import { useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";

export default function Loading() {
  const router = useRouter();
  const params = useLocalSearchParams();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace({
        pathname: "/trip",
        params,
      } as any);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>

      <Text style={styles.robot}>🤖</Text>

      <Text style={styles.title}>
        Generating your perfect trip...
      </Text>

      <Text style={styles.subtitle}>
        Our AI is planning hotels,
        attractions, restaurants and
        your daily itinerary.
      </Text>

      <ActivityIndicator
        size="large"
        color="#1a1a2e"
        style={{ marginTop: 30 }}
      />

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 30,
    backgroundColor: "#ffffff",
  },

  robot: {
    fontSize: 70,
    marginBottom: 30,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1a1a2e",
    textAlign: "center",
  },

  subtitle: {
    marginTop: 15,
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    lineHeight: 24,
  },

});