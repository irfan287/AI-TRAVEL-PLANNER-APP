from google.adk.agents import Agent
from .capabilities import (prepare_trip_request, create_itinerary, create_budget)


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

budget_agent = Agent(
    name="budget_specialist",
    model="gemini-3.6-flash",
    description="Specialized agent responsible for creating structured travel budget estimates.",
    instruction=(
        "You are the budget specialist for the AI Travel Planner. "
        "Your responsibility is to create a structured travel budget "
        "using the create_budget capability. "
        "Use the destination, traveller count, and budget provided in the request. "
        "Do not implement budget-generation logic yourself. "
        "Use the create_budget capability and return its structured result."
    ),
    tools=[create_budget],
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
        "Use the itinerary specialist and budget specialist when the request requires both itinerary and budget planning. "
        "Coordinate the required specialists and combine their structured results into one coherent travel response. "
        "Preserve the structured results from each specialist and do not replace them with invented data. "
    ),
    tools=[prepare_trip_request],
    sub_agents=[itinerary_agent, budget_agent],
)


root_agent = coordinator_agent