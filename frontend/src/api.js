import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:8000';

export const api = axios.create({
  baseURL: API_BASE,
  timeout: 5000,
});

/**
 * Fetch anomalies from backend.
 * 
 * YOUR TASK:
 * - Call GET /anomalies endpoint
 * - Handle errors gracefully (return empty array if fails)
 * - Return the alerts array from the response
 */
export async function fetchAnomalies() {
  try {
    // TODO: Implement API call
    // Use api.get('/anomalies')
    // Return response.data.alerts
  } catch (error) {
    console.error('Failed to fetch anomalies:', error);
    return [];
  }
}

/**
 * Health check (optional, for demo reliability).
 */
export async function checkHealth() {
  try {
    const response = await api.get('/health');
    return response.data.status === 'healthy';
  } catch {
    return false;
  }
}
