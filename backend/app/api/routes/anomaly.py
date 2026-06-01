from fastapi import APIRouter, Query

from app.services.anomaly_service import AnomalyService

router = APIRouter()
service = AnomalyService()

@router.get("/detect-anomaly")
def detect_anomaly(tenant_id: str | None = Query(None)):
    return service.detect(tenant_id=tenant_id)

@router.get("/anomaly/summary")
def anomaly_summary(tenant_id: str | None = Query(None)):
    return service.summary(tenant_id=tenant_id)

@router.get("/anomaly/root-cause")
def anomaly_root_cause(tenant_id: str | None = Query(None)):
    return service.root_cause(tenant_id=tenant_id)
