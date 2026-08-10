import { generateTripPlan } from "./gemini";

export async function testTripGeneration() {
  try {
    const trip = await generateTripPlan(
      "Goa",
      "13 Aug",
      "18 Aug",
      "A Couple",
      "Moderate",
    );

    console.log("Generated Trip:", trip);

    return trip;
  } catch (error) {
    console.error("Trip Generation Error:", error);
    throw error;
  }
}
