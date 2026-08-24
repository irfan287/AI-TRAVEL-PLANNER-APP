from google.adk.agents import Agent
from .capabilities import prepare_trip_request
 
coordinator_agent = Agent(
    name="travel_planner_coordinator",
    model="gemini-3.6-flash",
    description="Central coordinator for the AI Travel Planner.",
    instruction=(
        "You are the central coordinator for an AI Travel Planner. "
        "Understand the user's travel intent, determine the capabilities "
        "required to answer the request, and coordinate specialized agents "
        "when they are available. Do not implement specialized capabilities "
        "inside the coordinator."
     ),
    tools=[prepare_trip_request],
)


root_agent = coordinator_agent