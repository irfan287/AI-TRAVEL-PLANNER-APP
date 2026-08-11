import { GoogleGenAI, Type } from "@google/genai";
import { Trip } from "../types/trip";

const ai = new GoogleGenAI({
  apiKey: process.env.EXPO_PUBLIC_GEMINI_API_KEY!,
});

const tripResponseSchema = {
  type: Type.OBJECT,
  properties: {
    tripSummary: {
      type: Type.OBJECT,
      properties: {
        destination: {
          type: Type.STRING,
        },
        startDate: {
          type: Type.STRING,
        },
        endDate: {
          type: Type.STRING,
        },
        travelers: {
          type: Type.STRING,
        },
        budget: {
          type: Type.STRING,
        },
        bannerImage: {
          type: Type.STRING,
        },
      },
      required: [
        "destination",
        "startDate",
        "endDate",
        "travelers",
        "budget",
        "bannerImage",
      ],
    },

    weather: {
      type: Type.OBJECT,
      properties: {
        summary: {
          type: Type.STRING,
        },
        advice: {
          type: Type.STRING,
        },
      },
      required: ["summary", "advice"],
    },

    hotels: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: {
            type: Type.STRING,
          },
          rating: {
            type: Type.NUMBER,
          },
          price: {
            type: Type.STRING,
          },
          image: {
            type: Type.STRING,
          },
          address: {
            type: Type.STRING,
          },
        },
        required: ["name", "rating", "price", "address", "image"],
      },
    },

    restaurants: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: {
            type: Type.STRING,
          },
          cuisine: {
            type: Type.STRING,
          },
          rating: {
            type: Type.NUMBER,
          },
          price: {
            type: Type.STRING,
          },
          image: {
            type: Type.STRING,
          },
        },
        required: ["name", "cuisine", "rating", "price", "image"],
      },
    },

    itinerary: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          day: {
            type: Type.NUMBER,
          },
          title: {
            type: Type.STRING,
          },
          description: {
            type: Type.STRING,
          },
        },
        required: ["day", "title", "description"],
      },
    },

    packing: {
      type: Type.ARRAY,
      items: {
        type: Type.STRING,
      },
    },

    tips: {
      type: Type.ARRAY,
      items: {
        type: Type.STRING,
      },
    },

    emergency: {
      type: Type.ARRAY,
      items: {
        type: Type.STRING,
      },
    },
  },

  required: [
    "tripSummary",
    "weather",
    "hotels",
    "restaurants",
    "itinerary",
    "packing",
    "tips",
    "emergency",
  ],
};

export async function generateTripPlan(
  destination: string,
  startDate: string,
  endDate: string,
  travelers: string,
  budget: string,
): Promise<Trip> {
  const prompt = `
You are an AI travel planning assistant.

Create a practical, personalized travel plan based strictly on the user's requirements.

User requirements:

Destination: ${destination}
Start Date: ${startDate}
End Date: ${endDate}
Travellers: ${travelers}
Budget: ${budget}

Generate a realistic trip plan suitable for the given destination, dates,
traveller type and budget.

Return ONLY valid JSON matching the provided response schema.

Do not return markdown.
Do not return explanations outside the JSON.
Do not add extra fields.

For hotels and restaurants:
- Provide at least 5 hotel recommendations.
- Provide at least 5 restaurant recommendations.
- Recommendations must be relevant to the user's destination, traveller type and budget.
- Prefer well-known, suitable and varied options rather than repeating the same type of place.
- Ratings should be realistic estimates only.
- Prices should be approximate.
- Currency rule is mandatory:
  - If the destination is in India, all hotel and restaurant prices must be expressed in Indian Rupees (₹ / INR).
  - If the destination is outside India, all hotel and restaurant prices must be expressed in US Dollars ($ / USD).
  - Do not use any other currency.
  - Keep the currency consistent across all hotel and restaurant recommendations.
- Do not claim that a booking has been made.

For itinerary:
- Keep activities practical.
- Respect the trip duration.
- Avoid overloading a single day.
- Consider traveller type and budget.

For weather:
- Provide general expected travel guidance.
- Do not present uncertain weather information as a live forecast.

For packing, tips and emergency information:
- Keep the recommendations destination-relevant and practical.
`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: tripResponseSchema,
      },
    });

    if (!response.text) {
      throw new Error("Gemini returned an empty response.");
    }

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Trip Generation Error:", error);
    throw error;
  }
}

export default ai;
