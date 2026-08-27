from google.adk.agents import Agent
from .capabilities import prepare_trip_request, create_itinerary


itinerary_agent = Agent(
    name="itinerary_specialist",
    model="gemini-3.6-flash",
    description="Specialized agent responsible for creating structured travel itineraries.",
    instruction=(
    "You are the itinerary specialist for the AI Travel Planner. "
    "Your responsibility is to create a structured travel itinerary "
    "using the create_itinerary capability. "
    "Use the destination, traveller count, and budget provided in the request. "
    "Do not implement itinerary-generation logic yourself. "
    "Use the create_itinerary capability and return its structured result."
),
    tools=[create_itinerary],
)


coordinator_agent = Agent(
    name="travel_planner_coordinator",
    model="gemini-3.6-flash",
    description="Central coordinator for the AI Travel Planner.",
    instruction=(
        "You are the central coordinator for an AI Travel Planner. "
        "Understand the user's travel intent, determine the capabilities "
        "required to answer the request, and coordinate specialized agents "
        "when they are available. "
        "For travel itinerary-generation requests, use the itinerary specialist. "
        "Use prepare_trip_request to validate the minimum travel request when appropriate. "
        "Do not implement specialized travel capabilities inside the coordinator."
    ),
    tools=[prepare_trip_request],
    sub_agents=[itinerary_agent],
)


root_agent = coordinator_agent