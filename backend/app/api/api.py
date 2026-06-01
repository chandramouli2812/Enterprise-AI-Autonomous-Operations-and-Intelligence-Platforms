from fastapi import APIRouter

from app.api.routes.forecast import router as forecast_router
from app.api.routes.predict import router as predict_router
from app.api.routes.anomaly import router as anomaly_router
from app.api.routes.simulation import router as simulation_router
from app.api.routes.realtime import router as realtime_router

router = APIRouter()

router.include_router(
    forecast_router,
    tags=["Forecast"]
)

router.include_router(
    predict_router,
    tags=["Prediction"]
)

router.include_router(
    anomaly_router,
    tags=["Anomaly Detection"]
)

router.include_router(
    simulation_router,
    tags=["Simulation"]
)

router.include_router(
    realtime_router,
    tags=["Realtime"]
)