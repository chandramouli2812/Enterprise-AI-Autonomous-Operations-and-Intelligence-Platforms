from fastapi import APIRouter, HTTPException, Query

from app.services.prediction_service import PredictionService

router = APIRouter()
service = PredictionService()

@router.get("/train-model")
def train_model():
    return service.train()

@router.get("/forecast/models")
def get_forecast_models():
    return service.get_available_models()

@router.get("/forecast/best-model")
def get_best_model():
    return service.get_best_model()

@router.post("/forecast")
def get_forecast(horizon: str = Query('24h'), model: str = Query('xgboost')):
    try:
        return service.forecast(horizon=horizon, model=model)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc))

@router.get("/tenant/{tenant_id}")
def get_tenant_overview(tenant_id: str):
    return service.get_tenant_overview(tenant_id)
