/**
 * AlertTable component.
 * 
 * Display a table of alerts sorted by severity.
 * Use severity_label to color-code rows: HIGH (red), MEDIUM (yellow), LOW (green).
 */

export function AlertTable({ alerts }) {
  if (!alerts || alerts.length === 0) {
    return <div style={styles.emptyState}>No anomalies detected</div>;
  }

  const getSeverityColor = (label) => {
    switch (label) {
      case 'HIGH': return '#ff6b6b';    // red
      case 'MEDIUM': return '#ffd93d';  // yellow
      case 'LOW': return '#51cf66';     // green
      default: return '#ccc';
    }
  };

  return (
    <div style={styles.container}>
      <h2>Detected Anomalies ({alerts.length})</h2>
      <table style={styles.table}>
        <thead>
          <tr>
            <th>Asset</th>
            <th>Return (%)</th>
            <th>Severity</th>
            <th>Description</th>
            <th>Timestamp</th>
          </tr>
        </thead>
        <tbody>
          {alerts.map((alert, idx) => (
            <tr key={idx} style={{ backgroundColor: getSeverityColor(alert.severity_label) + '22' }}>
              <td><strong>{alert.asset}</strong></td>
              <td>{(alert.value * 100).toFixed(2)}%</td>
              <td>
                <span style={{
                  padding: '4px 8px',
                  borderRadius: '4px',
                  backgroundColor: getSeverityColor(alert.severity_label),
                  color: '#fff',
                  fontWeight: 'bold',
                  fontSize: '12px'
                }}>
                  {alert.severity_label}
                </span>
              </td>
              <td>{alert.description}</td>
              <td style={{ fontSize: '12px' }}>{alert.timestamp?.split('T')[0]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const styles = {
  container: { padding: '20px', fontFamily: 'Arial, sans-serif' },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    marginTop: '10px',
  },
  emptyState: {
    padding: '40px',
    textAlign: 'center',
    color: '#999',
    fontSize: '16px',
  },
};
