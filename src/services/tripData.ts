import { Trip } from "../types/trip";

export const dummyTrip: Trip = {
  destination: "Goa",

  startDate: "13 Aug",

  endDate: "18 Aug",

  travelers: "A Couple",

  budget: "Moderate",

  bannerImage:
    "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=1200",

  hotels: [
    {
      name: "The Leela Goa",

      rating: 4.8,

      price: "₹8500/Night",

      address: "Near Baga Beach",

      image:
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200",
    },
  ],

  restaurants: [
    {
      name: "Britto's",

      cuisine: "Seafood • Indian",

      rating: 4.7,

      price: "₹₹",

      image:
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200",
    },
  ],

  itinerary: [
    {
      day: 1,

      title: "Beach & Water Sports",

      description: "Morning at Baga Beach followed by parasailing and sunset.",
    },

    {
      day: 2,

      title: "Fort Aguada",

      description: "Explore Fort Aguada and enjoy Candolim nightlife.",
    },
  ],
};
