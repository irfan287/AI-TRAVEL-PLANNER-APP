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
 