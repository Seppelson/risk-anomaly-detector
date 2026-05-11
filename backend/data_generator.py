"""
Synthetic data generator for portfolio risk anomaly detection.

This simulates a portfolio of assets (stocks, indices) over time.
Most days are normal; some days we inject anomalies (big price drops, spikes in volatility).

Tasks for you:
- Implement the generate_timeseries() function to create synthetic price data
- Think about: How would you create realistic patterns with occasional anomalies?
"""

import numpy as np
from datetime import datetime, timedelta
from typing import Dict, List


def generate_timeseries(n_days: int = 100, n_assets: int = 5) -> Dict[str, List[float]]:
    """
    Generate synthetic time-series data for n_assets over n_days.
    
    Returns:
        Dict with keys like 'ASSET_0_price', 'ASSET_0_return' for each asset
    
    YOUR TASK:
    - Generate price data starting at 100 for each asset
    - Each day, price changes by a small random walk (~±1-2%)
    - On ~2 random days, inject a 5-10% anomalous move (simulating market shock)
    - Store both price and daily returns
    - Return as dictionary: {'ASSET_0_price': [...], 'ASSET_0_return': [...], ...}
    
    Hint: Use np.random.normal() for normal moves, np.random.choice() to select anomaly days
    """
    data = {}
    
    # TODO: Implement this
    # Start with price = 100 for each asset
    # Use a random walk: price[t] = price[t-1] * (1 + return[t])
    # Store in data dict as 'ASSET_i_price' and 'ASSET_i_return'
    
    return data


def get_current_snapshot() -> Dict:
    """
    Return the latest snapshot of portfolio data for the dashboard.
    Used by the API endpoint /anomalies.
    """
    data = generate_timeseries(n_days=100, n_assets=5)
    return {
        "timestamp": datetime.now().isoformat(),
        "data": data,
        "n_observations": len(next(iter(data.values())))
    }
