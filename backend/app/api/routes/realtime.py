import asyncio
import datetime
import random

from fastapi import APIRouter, WebSocket, WebSocketDisconnect

from app.core.websocket import ConnectionManager

router = APIRouter()
manager = ConnectionManager()

@router.websocket("/ws/telemetry")
async def telemetry_socket(websocket: WebSocket):
    await manager.connect(websocket)
    try:
        while True:
            payload = {
                "timestamp": datetime.datetime.utcnow().isoformat() + "Z",
                "event": random.choice([
                    "Anomaly scan completed",
                    "Forecast update available",
                    "Optimization recommendation generated",
                    "Tenant usage snapshot refreshed",
                    "Live sensor feed stabilized"
                ]),
                "severity": random.choice(["Info", "Warning", "Critical"]),
                "value": round(random.uniform(0.4, 0.98), 2)
            }
            await manager.broadcast(payload)
            await asyncio.sleep(8)
    except WebSocketDisconnect:
        manager.disconnect(websocket)
