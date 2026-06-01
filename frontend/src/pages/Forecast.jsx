import { useMemo, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';
import SectionHeader from '../components/SectionHeader';
import { actualSeries, forecastSeries, modelComparisons } from '../data/mockData';

const models = ['Prophet', 'ARIMA', 'XGBoost', 'LSTM'];

function Forecast() {
  const [selectedModel, setSelectedModel] = useState(models[0]);
  const [forecastHorizon, setForecastHorizon] = useState('24h');

  const selectedComparison = useMemo(
    () => modelComparisons.find((item) => item.model === selectedModel),
    [selectedModel]
  );

  const forecastSummary = {
    '24h': 'High-confidence next-day demand projection with anomaly-aware smoothing.',
    '7d': 'Weekly trend analysis balancing seasonal and peak patterns.',
    '30d': 'Monthly forecast using trend decomposition with uncertainty bands.',
    '90d': 'Quarterly planning suite for capacity and resource strategy.',
  };

  return (
    <main className="page-shell">
      <SectionHeader
        title="Forecasting Engine"
        description="Compare models, review forecast intervals, and monitor expected load across the enterprise."
      />

      <section className="panel panel--controls">
        <div className="panel__group">
          <label>Forecast horizon</label>
          <select value={forecastHorizon} onChange={(event) => setForecastHorizon(event.target.value)}>
            <option value="24h">Next 24 hours</option>
            <option value="7d">Next 7 days</option>
            <option value="30d">Next 30 days</option>
            <option value="90d">Next 90 days</option>
          </select>
        </div>
        <div className="panel__group">
          <label>Model selection</label>
          <select value={selectedModel} onChange={(event) => setSelectedModel(event.target.value)}>
            {models.map((model) => (
              <option key={model} value={model}>{model}</option>
            ))}
          </select>
        </div>
      </section>

      <section className="panel">
        <div className="panel__header">
          <h3>Actual vs forecasted operational load</h3>
          <span>{forecastSummary[forecastHorizon]}</span>
        </div>
        <div className="chart-card chart-card--full">
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={[...actualSeries, ...forecastSeries]}>
              <CartesianGrid stroke="#e6e8ee" strokeDasharray="4 4" />
              <XAxis dataKey="timestamp" tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} width={44} />
              <Tooltip />
              <Legend />
              <Line type="monotone" data={actualSeries} dataKey="value" name="Actual" stroke="#0066ff" strokeWidth={3} dot={false} />
              <Line type="monotone" data={forecastSeries} dataKey="value" name="Forecast" stroke="#ff6b24" strokeWidth={3} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="panel panel--grid">
        <div className="panel__section">
          <div className="panel__header"><h3>Model comparison</h3></div>
          <table className="data-table">
            <thead>
              <tr>
                <th>Model</th>
                <th>Accuracy</th>
                <th>Latency</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              {modelComparisons.map((metric) => (
                <tr key={metric.model} className={metric.model === selectedModel ? 'data-table__active' : ''}>
                  <td>{metric.model}</td>
                  <td>{metric.accuracy}</td>
                  <td>{metric.latency}</td>
                  <td>{metric.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="panel__section panel__section--summary">
          <div className="panel__header"><h3>Selected model insights</h3></div>
          <div className="panel__card">
            <p className="card-label">Current model</p>
            <h4>{selectedComparison?.model}</h4>
            <p>{selectedComparison?.notes}</p>
            <div className="tag-grid">
              <span className="tag tag--primary">Accuracy {selectedComparison?.accuracy}</span>
              <span className="tag tag--secondary">Latency {selectedComparison?.latency}</span>
            </div>
          </div>
          <div className="panel__card panel__card--compact">
            <p className="card-label">Forecast confidence</p>
            <h4>Stable</h4>
            <p>Confidence intervals are computed using recent trend dispersion and spike variance.</p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Forecast;
