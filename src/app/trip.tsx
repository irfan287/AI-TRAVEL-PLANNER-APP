import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { generateTripPlan } from "../services/gemini";
import type { Trip as TripType } from "../types/trip";

import DayPlanCard from "../components/DayPlanCard";
import HeroBanner from "../components/HeroBanner";
import HotelCard from "../components/HotelCard";
import RestaurantCard from "../components/RestaurantCard";
import TripSummaryCard from "../components/TripSummaryCard";

export default function Trip() {
  const params = useLocalSearchParams();

  const destination = String(params.destination ?? "");
  const travelers = String(params.travelers ?? "");
  const startDate = String(params.startDate ?? "");
  const endDate = String(params.endDate ?? "");
  const budget = String(params.budget ?? "");

  const [trip, setTrip] = useState<TripType | null>(null);
  useEffect(() => {
    async function loadTrip() {
      try {
        setLoading(true);
        setError(null);

        const generatedTrip = await generateTripPlan(
          destination,
          startDate,
          endDate,
          travelers,
          budget,
        );

        setTrip(generatedTrip);
      } catch (error) {
        console.error("Trip Loading Error:", error);
        setError("Unable to generate trip plan.");
      } finally {
        setLoading(false);
      }
    }

    loadTrip();
  }, [destination, startDate, endDate, travelers, budget]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const dates = `${startDate} - ${endDate}`;

  if (loading) {
    return (
      <View style={styles.container}>
        <View
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
          <Text>Generating your trip...</Text>
        </View>
      </View>
    );
  }

  if (error || !trip) {
    return (
      <View style={styles.container}>
        <View
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
          <Text>{error ?? "Trip could not be generated."}</Text>
        </View>
      </View>
    );
  }
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <HeroBanner
        image={trip.bannerImage}
        destination={destination}
        dates={dates}
        travelers={travelers}
        budget={budget}
      />

      <TripSummaryCard
        destination={destination}
        dates={dates}
        travelers={travelers}
        budget={budget}
      />

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16 }}
      >
        {trip.hotels.map((hotel, index) => (
          <View key={`${hotel.name}-${index}`} style={{ marginRight: 16 }}>
            <HotelCard
              image={hotel.image}
              name={hotel.name}
              rating={hotel.rating.toString()}
              price={hotel.price}
              address={hotel.address}
            />
          </View>
        ))}
      </ScrollView>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16 }}
      >
        {trip.restaurants.map((restaurant, index) => (
          <View key={`${restaurant.name}-${index}`} style={{ marginRight: 16 }}>
            <RestaurantCard
              image={restaurant.image}
              name={restaurant.name}
              cuisine={restaurant.cuisine}
              rating={restaurant.rating.toString()}
              price={restaurant.price}
            />
          </View>
        ))}
      </ScrollView>

      {trip.itinerary.map((item) => (
        <DayPlanCard
          key={item.day}
          day={item.day}
          title={item.title}
          description={item.description}
        />
      ))}

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F6F7FB",
    padding: 18,
  },
});
