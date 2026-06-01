import { useEffect, useMemo, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { detectAnomaly, getHealth, getTenantOverview, trainModel } from '../api/analytics';
import MetricCard from '../components/MetricCard';
import SectionHeader from '../components/SectionHeader';
import { actualSeries, forecastSeries, optimizationRecommendations, rootCauses, tenantProfiles } from '../data/mockData';

function Dashboard() {
  const [liveStatus, setLiveStatus] = useState('Connecting…');
  const [anomalyResponse, setAnomalyResponse] = useState(null);
  const [trainingResponse, setTrainingResponse] = useState(null);
  const [selectedTenant, setSelectedTenant] = useState(tenantProfiles[0].id);
  const [tenantOverview, setTenantOverview] = useState(null);
  const [liveEvents, setLiveEvents] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const refresh = async () => {
      try {
        const [health, anomaly] = await Promise.all([getHealth(), detectAnomaly()]);
        setLiveStatus(health.message || 'Platform online');
        setAnomalyResponse(anomaly.status || 'No anomaly detected');
      } catch (error) {
        setLiveStatus('Backend unavailable');
      }
    };

    refresh();
    const interval = setInterval(refresh, 18000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const ws = new WebSocket('ws://127.0.0.1:8000/ws/telemetry');

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        setLiveEvents((prev) => [data, ...prev].slice(0, 5));
      } catch {
        // ignore parse errors
      }
    };

    ws.onclose = () => {
      setLiveStatus('Live telemetry disconnected');
    };

    return () => ws.close();
  }, []);

  useEffect(() => {
    const fetchTenant = async () => {
      try {
        const overview = await getTenantOverview(selectedTenant);
        setTenantOverview(overview);
      } catch (error) {
        setTenantOverview(null);
      }
    };

    fetchTenant();
  }, [selectedTenant]);

  const tenant = useMemo(
    () => tenantProfiles.find((item) => item.id === selectedTenant),
    [selectedTenant]
  );

  const onTrain = async () => {
    setLoading(true);
    try {
      const result = await trainModel();
      setTrainingResponse(result);
    } catch (error) {
      setTrainingResponse({ error: 'Training endpoint not reachable' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="page-shell">
      <SectionHeader
        title="Enterprise Intelligence Dashboard"
        description="Monitor forecasts, detect anomalies, and review autonomous recommendations for your operations center."
      />

      <section className="top-summary">
        <div className="top-summary__meta">
          <p className="label">Tenant</p>
          <select value={selectedTenant} onChange={(event) => setSelectedTenant(event.target.value)}>
            {tenantProfiles.map((profile) => (
              <option key={profile.id} value={profile.id}>
                {profile.name} — {profile.role}
              </option>
            ))}
          </select>
          <div className="tenant-status">{tenant?.role} view active</div>
          {tenantOverview ? (
            <div className="tenant-metrics">
              <span>Forecast accuracy: {tenantOverview.kpis.forecast_accuracy}</span>
              <span>Anomaly rate: {tenantOverview.kpis.anomaly_rate}</span>
              <span>Resource efficiency: {tenantOverview.kpis.resource_efficiency}</span>
            </div>
          ) : null}
        </div>

        <div className="top-summary__metrics">
          <MetricCard title="Platform status" value={liveStatus} variant="secondary" />
          <MetricCard title="Latest anomaly scan" value={anomalyResponse || 'Unknown'} variant="danger" />
          <MetricCard title="Forecast horizon" value="24h" unit="ahead" />
          <MetricCard title="Recommendations" value={optimizationRecommendations.length} unit="active" />
        </div>
      </section>

      <section className="panel panel--grid">
        <div className="panel__section panel__section--wide">
          <div className="panel__header">
            <h3>Forecast confidence and load projection</h3>
            <button className="button button--primary" onClick={onTrain} disabled={loading}>
              {loading ? 'Training…' : 'Refresh forecast'}
            </button>
          </div>
          <div className="chart-card">
            <ResponsiveContainer width="100%" height={320}>
              <LineChart data={[...actualSeries, ...forecastSeries]}>
                <CartesianGrid stroke="#e6e8ee" strokeDasharray="4 4" />
                <XAxis dataKey="timestamp" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} width={44} />
                <Tooltip />
                <Line name="Actual" data={actualSeries} dataKey="value" stroke="#6d5dfc" strokeWidth={3} dot={false} />
                <Line name="Forecast" data={forecastSeries} dataKey="value" stroke="#24b47e" strokeDasharray="5 5" strokeWidth={3} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          {trainingResponse ? (
            <div className="panel__note">
              <strong>Forecast status:</strong> {trainingResponse.message || 'Completed'}
            </div>
          ) : null}
        </div>

        <div className="panel__section">
          <div className="panel__header">
            <h3>Anomaly impact and root cause</h3>
          </div>
          <div className="panel__card">
            <p className="card-label">Last detected risk</p>
            <h4>Cooling system inefficiency</h4>
            <p className="card-text">Correlation analysis points to a cooling inefficiency event in Facility A which raised load and anomaly severity.</p>
            <div className="tag-grid">
              <span className="tag tag--high">Severity: High</span>
              <span className="tag tag--medium">Confidence: 92%</span>
            </div>
          </div>
          <div className="panel__card panel__card--compact">
            <p className="card-label">Autonomous recommendation</p>
            <h4>Redistribute load to Facility C</h4>
            <p className="card-text">Shift peak workload during afternoon hours to reduce overload risk and lower energy cost.</p>
          </div>
        </div>
      </section>

      <section className="panel panel--events">
        <div className="panel__header">
          <h3>Live telemetry feed</h3>
          <span>Real-time operational event stream</span>
        </div>
        <div className="live-feed">
          {liveEvents.map((event, index) => (
            <article key={index} className="live-event">
              <div className="live-event__headline">{event.event}</div>
              <div className="live-event__context">{event.timestamp}</div>
              <div className="live-event__meta">Severity: {event.severity} · Value: {event.value}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="panel panel--grid panel--recommendations">
        <div className="panel__section">
          <div className="panel__header"><h3>Active optimization strategies</h3></div>
          <div className="recommendation-list">
            {optimizationRecommendations.map((item) => (
              <article key={item.title} className="recommendation-card">
                <h4>{item.title}</h4>
                <p>{item.summary}</p>
                <div className="recommendation-meta">
                  <span>{item.impact}</span>
                  <span>{item.risk} risk</span>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="panel__section">
          <div className="panel__header"><h3>Root-cause analysis insights</h3></div>
          <div className="root-cause-list">
            {rootCauses.map((item) => (
              <article key={item.title} className="root-cause-card">
                <h4>{item.title}</h4>
                <p>{item.description}</p>
                <span className={`tag tag--${item.severity.toLowerCase()}`}>{item.severity}</span>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default Dashboard;
