import { useLocalSearchParams } from "expo-router";
import { ScrollView, StyleSheet, View } from "react-native";

import DayPlanCard from "../components/DayPlanCard";
import HeroBanner from "../components/HeroBanner";
import HotelCard from "../components/HotelCard";
import RestaurantCard from "../components/RestaurantCard";
import TripSummaryCard from "../components/TripSummaryCard";
import { dummyTrip } from "../services/tripData";

export default function Trip() {
  const params = useLocalSearchParams();

  const destination = String(params.destination ?? "");
  const travelers = String(params.travelers ?? "");
  const startDate = String(params.startDate ?? "");
  const endDate = String(params.endDate ?? "");
  const budget = String(params.budget ?? "");

  const trip = dummyTrip;

  const dates = `${startDate} - ${endDate}`;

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

      <HotelCard
        image={trip.hotels[0].image}
        name={trip.hotels[0].name}
        rating={trip.hotels[0].rating.toString()}
        price={trip.hotels[0].price}
        address={trip.hotels[0].address}
      />

      <RestaurantCard
        image={trip.restaurants[0].image}
        name={trip.restaurants[0].name}
        cuisine={trip.restaurants[0].cuisine}
        rating={trip.restaurants[0].rating.toString()}
        price={trip.restaurants[0].price}
      />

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
