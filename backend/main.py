"""
FastAPI backend for risk anomaly detection.

Three endpoints:
- GET /health: Server status
- GET /anomalies: Detect and return ranked anomalies
- POST /predict: Score new data (optional)

YOUR TASK:
- Complete the /anomalies endpoint to call detect_anomalies() and return results
- Optional: Implement /predict to score new returns
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict
import uvicorn

from data_generator import get_current_snapshot
from anomaly_detector import detect_anomalies, format_alert_for_api


app = FastAPI(title="Risk Anomaly Detector")

# Allow requests from React frontend (localhost:3000)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health_check():
    """Liveness probe for Docker."""
    return {"status": "healthy", "service": "risk-anomaly-detector"}


@app.get("/anomalies")
def get_anomalies():
    """
    Detect anomalies in current portfolio data and return ranked alerts.
    
    YOUR TASK:
    - Call get_current_snapshot() to get data
    - Call detect_anomalies() on that data
    - Format each alert using format_alert_for_api()
    - Return as JSON with structure:
      {
        "timestamp": "...",
        "alerts": [ { alert dicts } ],
        "total_alerts": N,
        "high_severity_count": N
      }
    """
    # TODO: Implement
    pass


class ScoreRequest(BaseModel):
    """Request payload for /predict endpoint (optional)."""
    returns: List[float]


@app.post("/predict")
def predict_anomalies(request: ScoreRequest):
    """
    Optional: Score a batch of returns for anomalies.
    Useful for testing different data patterns.
    """
    # TODO: Implement if you have time
    pass


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
