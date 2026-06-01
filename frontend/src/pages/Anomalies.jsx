import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import SectionHeader from '../components/SectionHeader';
import { anomalyHistory, rootCauses } from '../data/mockData';
import { detectAnomaly } from '../api/analytics';

function Anomalies() {
  const [scanResult, setScanResult] = useState('Ready for live scan');
  const [loading, setLoading] = useState(false);

  const onScan = async () => {
    setLoading(true);
    try {
      const result = await detectAnomaly();
      setScanResult(result.status || 'No anomaly detected');
    } catch (error) {
      setScanResult('Anomaly service unavailable');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="page-shell">
      <SectionHeader
        title="Enterprise Anomaly Detection"
        description="Detect operational anomalies, rate severity, and surface root-cause signals for rapid incident response."
      />

      <section className="panel panel--controls">
        <div className="panel__group">
          <p className="card-label">Live anomaly scan</p>
          <button className="button button--primary" onClick={onScan} disabled={loading}>
            {loading ? 'Scanning…' : 'Run anomaly detection'}
          </button>
        </div>
        <div className="panel__group panel__group--status">
          <p className="card-label">Scan result</p>
          <div className="status-badge">{scanResult}</div>
        </div>
      </section>

      <section className="panel">
        <div className="panel__header">
          <h3>Anomaly event frequency</h3>
          <span>Historical anomaly load for the past two weeks</span>
        </div>
        <div className="chart-card chart-card--full">
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={anomalyHistory} margin={{ top: 24, right: 16, left: 0, bottom: 0 }}>
              <CartesianGrid stroke="#e6e8ee" strokeDasharray="4 4" />
              <XAxis dataKey="period" tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} width={44} />
              <Tooltip />
              <Bar dataKey="score" name="Anomaly score" fill="#ff6b24" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="panel panel--grid">
        {rootCauses.map((item) => (
          <article key={item.title} className="root-cause-card">
            <h4>{item.title}</h4>
            <p>{item.description}</p>
            <span className={`tag tag--${item.severity.toLowerCase()}`}>{item.severity}</span>
          </article>
        ))}
      </section>
    </main>
  );
}

export default Anomalies;
