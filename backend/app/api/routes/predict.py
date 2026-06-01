from fastapi import APIRouter, HTTPException

from app.services.prediction_service import PredictionService

router = APIRouter()
service = PredictionService()

@router.post("/predict")
def predict(data: dict):
    if not data:
        raise HTTPException(status_code=400, detail="Payload body is required")

    if "model" not in data:
        raise HTTPException(status_code=400, detail="Model selection is required")

    try:
        return service.predict_power(data)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc))
