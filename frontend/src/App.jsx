import { useState, useEffect } from 'react';
import { fetchAnomalies, checkHealth } from './api';
import { AlertTable } from './components';

/**
 * Main dashboard component.
 * 
 * YOUR TASK:
 * - On mount, fetch anomalies from backend
 * - Display loading state while fetching
 * - Display alerts using AlertTable component
 * - Add a "Refresh" button to re-fetch
 * - Optional: Show health status (is backend running?)
 * 
 * Hint: Use useState for alerts, loading state; useEffect for fetch on mount
 */
export function App() {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [backendHealthy, setBackendHealthy] = useState(false);

  // TODO: Implement useEffect to fetch on mount
  useEffect(() => {
    // Fetch alerts when component mounts
    // Set loading=true, call fetchAnomalies(), update alerts, set loading=false
    // Also call checkHealth() and set backendHealthy
  }, []);

  const handleRefresh = async () => {
    // TODO: Implement refresh button handler
    // Similar to useEffect: set loading, fetch, update state
  };

  return (
    <div style={styles.app}>
      <header style={styles.header}>
        <h1>Risk Anomaly Detector</h1>
        <div style={styles.headerActions}>
          <button onClick={handleRefresh} disabled={loading} style={styles.button}>
            {loading ? 'Loading...' : 'Refresh'}
          </button>
          <span style={{ ...styles.healthBadge, backgroundColor: backendHealthy ? '#51cf66' : '#ff6b6b' }}>
            {backendHealthy ? '✓ Backend Ready' : '✗ Backend Offline'}
          </span>
        </div>
      </header>

      <main style={styles.main}>
        {error && <div style={styles.errorBanner}>{error}</div>}
        {loading && <div style={styles.loadingBanner}>Loading anomalies...</div>}
        
        <AlertTable alerts={alerts} />
      </main>
    </div>
  );
}

const styles = {
  app: {
    minHeight: '100vh',
    backgroundColor: '#f5f5f5',
    fontFamily: 'Arial, sans-serif',
  },
  header: {
    backgroundColor: '#1e3a8a',
    color: '#fff',
    padding: '20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerActions: {
    display: 'flex',
    gap: '15px',
    alignItems: 'center',
  },
  button: {
    padding: '8px 16px',
    backgroundColor: '#3b82f6',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '14px',
  },
  healthBadge: {
    padding: '6px 12px',
    borderRadius: '12px',
    color: '#fff',
    fontSize: '12px',
    fontWeight: 'bold',
  },
  main: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '20px',
  },
  errorBanner: {
    backgroundColor: '#ff6b6b',
    color: '#fff',
    padding: '12px',
    borderRadius: '4px',
    marginBottom: '20px',
  },
  loadingBanner: {
    backgroundColor: '#3b82f6',
    color: '#fff',
    padding: '12px',
    borderRadius: '4px',
    marginBottom: '20px',
  },
};
