# Risk Anomaly Detector

A prototype full-stack application for detecting anomalous risk signals in portfolio data.

## Problem

Risk analysts spend time triaging noisy alerts from static thresholds. This system detects real anomalies using statistical baselines and ranks them by severity, reducing false positives.

## Quick Start

### Local (with Docker)
```bash
docker-compose up --build
```

Then open:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000/docs (Swagger docs)

### Backend only (Python)
```bash
cd backend
pip install -r requirements.txt
python main.py
```

### Frontend only (Node)
```bash
cd frontend
npm install
npm run dev
```

## Architecture

```
┌──────────────────┐
│   React UI       │ (port 3000)
│ - Alert table    │
│ - Severity color │
│ - Refresh button │
└────────┬─────────┘
         │ (HTTP)
┌────────▼─────────┐
│  FastAPI Backend │ (port 8000)
│ - /health        │
│ - /anomalies     │
│ - /predict       │
└────────┬─────────┘
         │
┌────────▼─────────┐
│ Anomaly Detector │
│ - Z-score        │
│ - In-memory data │
└──────────────────┘
```

## Implementation Tasks

### Backend (Python)

1. **data_generator.py**: Implement `generate_timeseries()` 
   - Create synthetic price data with random walk
   - Inject ~2 anomalous days (5-10% moves)
   - Return dict with 'ASSET_i_price' and 'ASSET_i_return' keys

2. **anomaly_detector.py**: Implement `detect_anomalies()`
   - Calculate z-scores on returns
   - Flag anything >2.5 std devs as anomalous
   - Return sorted Alert objects with severity 0-1

3. **main.py**: Implement `GET /anomalies`
   - Call get_current_snapshot() for data
   - Call detect_anomalies() to get alerts
   - Return JSON with alerts, counts, timestamp

### Frontend (React)

1. **api.js**: Implement `fetchAnomalies()`
   - Call GET /anomalies endpoint
   - Handle errors gracefully
   - Return alerts array

2. **App.jsx**: Implement React hooks
   - useEffect to fetch on mount
   - useState for alerts, loading, error
   - handleRefresh to re-fetch
   - Call checkHealth() for backend status

## Success Criteria

- [ ] Backend generates synthetic data with anomalies
- [ ] `/anomalies` endpoint returns ranked alerts
- [ ] Frontend fetches and displays alerts <1s
- [ ] Severity color coding works (HIGH=red, MEDIUM=yellow, LOW=green)
- [ ] Refresh button works
- [ ] Docker stack runs with `docker-compose up`

## Demo Script (3 minutes)

1. Open http://localhost:3000
2. "This dashboard shows our latest portfolio anomalies detected automatically."
3. Click Refresh → show alerts appearing
4. Point to HIGH severity (red) alerts: "These are statistically unusual moves—worth investigating."
5. Show /docs Swagger page: "API is clean and documented."
6. "Whole stack deployed with one command: `docker-compose up`."

## Tech Stack

- **Backend**: Python, FastAPI, scikit-learn
- **Frontend**: React, Vite, Axios
- **Data**: Synthetic time-series, z-score anomaly detection
- **Deployment**: Docker, docker-compose

---

**Your tasks**: Fill in the TODOs in `backend/data_generator.py`, `backend/anomaly_detector.py`, `backend/main.py`, and `frontend/src/api.js`, `frontend/src/App.jsx`.

Each file has detailed instructions in comments. Start with the backend data generator.
