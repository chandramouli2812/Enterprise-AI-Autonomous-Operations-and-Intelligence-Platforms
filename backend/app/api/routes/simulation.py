from fastapi import APIRouter, HTTPException

from app.services.simulation_service import SimulationService

router = APIRouter()
service = SimulationService()

@router.post("/simulate")
def simulate(payload: dict):
    scenario = payload.get("scenario", "demand_surge")
    horizon = payload.get("horizon", "24h")
    if not scenario:
        raise HTTPException(status_code=400, detail="Simulation scenario is required")
    return service.simulate(scenario=scenario, horizon=horizon)
