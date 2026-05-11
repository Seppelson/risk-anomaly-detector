"""
Anomaly detection logic.

We use a simple statistical baseline: z-score on returns.
Anything >2.5 standard deviations from mean is flagged as anomalous.

Scikit-learn's IsolationForest is an alternative if you want to try it.

YOUR TASK:
- Implement detect_anomalies() to flag outliers in return data
- Return a list of alerts sorted by severity (absolute z-score)
"""

import numpy as np
from typing import List, Dict
from dataclasses import dataclass
from datetime import datetime, timedelta


@dataclass
class Alert:
    """Represents a detected anomaly."""
    asset: str
    timestamp: str
    severity: float  # 0-1, higher = more severe
    value: float     # The return value that triggered the alert
    description: str


def detect_anomalies(timeseries_data: Dict[str, List[float]], threshold: float = 2.5) -> List[Alert]:
    """
    Detect anomalies using z-score on returns.
    
    Args:
        timeseries_data: Dict with keys 'ASSET_i_return', 'ASSET_i_price', etc.
        threshold: Z-score threshold (2.5 = ~98th percentile)
    
    Returns:
        List of Alert objects sorted by severity (highest first)
    
    YOUR TASK:
    - Loop through each asset's return data
    - Calculate mean and std of returns
    - Compute z-scores: (return - mean) / std
    - Flag as anomaly if |z-score| > threshold
    - For each anomaly, create an Alert with:
      * asset name
      * timestamp (simulate as today - (remaining_days_back) days)
      * severity: min(abs(z_score) / threshold, 1.0)  (normalize to 0-1)
      * value: the actual return value
      * description: something like "Unusual return detected: +5.2%"
    - Return sorted by severity descending
    
    Hint: Use np.abs() for absolute value, np.argsort() for sorting
    """
    alerts = []
    
    # TODO: Implement anomaly detection
    
    return sorted(alerts, key=lambda a: a.severity, reverse=True)


def format_alert_for_api(alert: Alert) -> Dict:
    """Convert Alert object to JSON-serializable dict."""
    return {
        "asset": alert.asset,
        "timestamp": alert.timestamp,
        "severity": round(alert.severity, 2),
        "severity_label": "HIGH" if alert.severity > 0.7 else "MEDIUM" if alert.severity > 0.4 else "LOW",
        "value": round(alert.value, 4),
        "description": alert.description
    }
