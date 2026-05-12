# Implementation Tasks

Follow these in order. Each step unlocks the next one.

## 1. Generate Synthetic Portfolio Data

File: `backend/data_generator.py`

- Implement `generate_timeseries()`.
- Create price series for multiple assets starting around `100`.
- Use a small random walk for normal daily movement.
- Inject a small number of obvious anomaly days with larger moves.
- Derive daily returns from the price series.
- Return a dictionary with keys like `ASSET_0_price` and `ASSET_0_return`.

Why first:
The rest of the prototype depends on having usable data.

## 2. Detect Anomalies From Returns

File: `backend/anomaly_detector.py`

- Implement `detect_anomalies()`.
- Read each asset's return series from the generated data.
- Compute mean and standard deviation.
- Compute z-scores for each return value.
- Flag values above the anomaly threshold.
- Create `Alert` objects with asset, timestamp, severity, value, and description.
- Sort alerts by severity descending.

Why second:
The API cannot return meaningful results until anomaly detection works.

## 3. Expose Alerts Through the Backend API

File: `backend/main.py`

- Implement `get_anomalies()`.
- Call `get_current_snapshot()`.
- Pass the returned data into `detect_anomalies()`.
- Format alerts with `format_alert_for_api()`.
- Return a response with:
  - `timestamp`
  - `alerts`
  - `total_alerts`
  - `high_severity_count`

Optional:

- Implement `POST /predict` only if the core flow already works.

Why third:
The frontend depends on this endpoint.

## 4. Connect the Frontend to the Backend

File: `frontend/src/api.js`

- Implement `fetchAnomalies()`.
- Call `GET /anomalies`.
- Return `response.data.alerts`.
- Handle failures by logging the error and returning an empty array.

Why fourth:
This is the bridge between the UI and the backend.

## 5. Load and Refresh Data in the Dashboard

File: `frontend/src/App.jsx`

- Implement the startup fetch in `useEffect()`.
- Set `loading` before the request and reset it after.
- Store fetched alerts in state.
- Store fetch failures in `error`.
- Call `checkHealth()` and update `backendHealthy`.
- Implement `handleRefresh()` with the same fetch flow.

Why fifth:
The UI is already scaffolded, but it needs real state and network behavior.

## 6. Run the Core Flow Locally

Files involved:

- `backend/requirements.txt`
- `frontend/package.json`
- `docker-compose.yml`

Tasks:

- Install backend dependencies.
- Install frontend dependencies.
- Run backend and confirm `/health` works.
- Run frontend and confirm it loads.
- Verify the dashboard shows anomaly rows.
- Verify the Refresh button triggers a new fetch.

Why now:
This is the first full vertical-slice check.

## 7. Fix Integration Issues

Likely files:

- `backend/main.py`
- `frontend/src/api.js`
- `frontend/src/App.jsx`
- `docker-compose.yml`

Tasks:

- Fix CORS or URL mismatches if the frontend cannot reach the backend.
- Fix empty-state issues if no alerts appear.
- Fix serialization issues if the API returns unexpected data.
- Fix loading or error-state behavior in the UI.

Why here:
The prototype is only useful once the end-to-end flow is stable.

## 8. Verify Docker Startup

Files:

- `backend/Dockerfile`
- `frontend/Dockerfile`
- `docker-compose.yml`

Tasks:

- Run `docker-compose up --build`.
- Confirm backend starts on port `8000`.
- Confirm frontend starts on port `3000`.
- Confirm the UI still displays alerts through Docker.

Why after local verification:
Docker should package a working app, not be used to debug unfinished logic.

## 9. Final Demo Polish

File: `README.md`

Tasks:

- Make sure the quick-start steps still match reality.
- Make sure the demo script matches the actual app behavior.
- Make sure you can explain:
  - how synthetic data is generated
  - how anomalies are detected
  - how the frontend fetches and displays alerts

## Minimum Done Definition

You can consider the prototype done when all of these are true:

- `generate_timeseries()` returns valid synthetic prices and returns.
- `detect_anomalies()` returns ranked alert objects.
- `GET /anomalies` returns usable JSON.
- The frontend loads alerts on page load.
- The Refresh button works.
- The app runs locally.
- The app runs through Docker.