def prepare_trip_request(
    destination: str,
    travellers: int,
    budget: str,
) -> dict:
    """Prepare and validate the minimum travel request for the coordinator."""

    if not destination or not destination.strip():
        return {
            "status": "fallback",
            "capability": "prepare_trip_request",
            "message": "Destination is required to prepare a travel request.",
        }

    if travellers < 1:
        return {
            "status": "fallback",
            "capability": "prepare_trip_request",
            "message": "Travellers must be at least 1.",
        }

    if not budget or not budget.strip():
        return {
            "status": "fallback",
            "capability": "prepare_trip_request",
            "message": "Budget information is required.",
        }

    return {
        "status": "success",
        "capability": "prepare_trip_request",
        "result": {
            "destination": destination.strip(),
            "travellers": travellers,
            "budget": budget.strip(),
        },
    }



def create_itinerary(
    destination: str,
    travellers: int,
    budget: str,
) -> dict:
    """Create a structured 3-day travel itinerary for the requested destination."""

    if not destination or not destination.strip():
        return {
            "status": "fallback",
            "capability": "create_itinerary",
            "message": "Destination is required to create an itinerary.",
        }

    if travellers < 1:
        return {
            "status": "fallback",
            "capability": "create_itinerary",
            "message": "Travellers must be at least 1.",
        }

    if not budget or not budget.strip():
        return {
            "status": "fallback",
            "capability": "create_itinerary",
            "message": "Budget information is required to create an itinerary.",
        }

    destination_name = destination.strip()
    budget_level = budget.strip()

    itinerary = [
        {
            "day": 1,
            "title": f"Arrival and {destination_name} local exploration",
            "description": (
                f"Arrive in {destination_name}, complete accommodation check-in, "
                f"and explore nearby local attractions at a comfortable pace."
            ),
            "focus": "arrival_and_local_exploration",
        },
        {
            "day": 2,
            "title": f"Major attractions and experiences in {destination_name}",
            "description": (
                f"Explore major attractions in {destination_name}, experience "
                f"local culture and food, and include activities appropriate "
                f"for a {budget_level} budget."
            ),
            "focus": "major_attractions_and_local_experiences",
        },
        {
            "day": 3,
            "title": f"Final sightseeing and departure from {destination_name}",
            "description": (
                f"Complete priority sightseeing in {destination_name}, "
                f"allow time for local experiences or shopping, and prepare "
                f"for departure."
            ),
            "focus": "final_sightseeing_and_departure",
        },
    ]

    return {
        "status": "success",
        "capability": "create_itinerary",
        "result": {
            "destination": destination_name,
            "travellers": travellers,
            "budget": budget_level,
            "duration_days": 3,
            "itinerary": itinerary,
        },
    }

def create_budget(
    destination: str,
    travellers: int,
    budget: str,
) -> dict:
    """Create a structured budget estimate for the requested destination."""

    if not destination or not destination.strip():
        return {
            "status": "fallback",
            "capability": "create_budget",
            "message": "Destination is required to create a budget.",
        }

    if travellers < 1:
        return {
            "status": "fallback",
            "capability": "create_budget",
            "message": "Travellers must be at least 1.",
        }

    if not budget or not budget.strip():
        return {
            "status": "fallback",
            "capability": "create_budget",
            "message": "Budget information is required to create a budget.",
        }

    destination_name = destination.strip()
    budget_level = budget.strip()

    breakdown = {
        "accommodation": f"Accommodation estimate for a {budget_level} budget in {destination_name}.",
        "food": f"Food and dining estimate for {travellers} traveller(s) in {destination_name}.",
        "transport": f"Local transportation estimate for {travellers} traveller(s).",
        "activities": f"Activities and sightseeing estimate for {destination_name}.",
        "miscellaneous": "Miscellaneous and contingency allowance.",
    }

    return {
        "status": "success",
        "capability": "create_budget",
        "result": {
            "destination": destination_name,
            "travellers": travellers,
            "budget": budget_level,
            "breakdown": breakdown,
        },
    }
