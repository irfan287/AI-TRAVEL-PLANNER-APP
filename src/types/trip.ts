export interface TripSummary {
  destination: string;
  startDate: string;
  endDate: string;
  travelers: string;
  budget: string;
  bannerImage: string;
}

export interface Weather {
  summary: string;
  advice: string;
}

export interface Hotel {
  name: string;
  rating: number;
  price: string;
  address: string;
  image: string;
}

export interface Restaurant {
  name: string;
  cuisine: string;
  rating: number;
  price: string;
  image: string;
}

export interface DayPlan {
  day: number;
  title: string;
  description: string;
}

export interface Trip {
  destination: string;
  startDate: string;
  endDate: string;
  travelers: string;
  budget: string;
  bannerImage: string;

  hotels: Hotel[];
  restaurants: Restaurant[];
  itinerary: DayPlan[];
}
