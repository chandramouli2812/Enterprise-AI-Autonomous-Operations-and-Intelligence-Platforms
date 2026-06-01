import SectionHeader from '../components/SectionHeader';
import { reportRows } from '../data/mockData';

function Reports() {
  return (
    <main className="page-shell">
      <SectionHeader
        title="Operational Reports"
        description="Review executive summaries, KPI scorecards, and model performance trends across your tenant portfolio."
      />

      <section className="panel panel--wide">
        <div className="panel__header">
          <h3>Summary scorecard</h3>
        </div>
        <div className="report-table">
          <div className="report-row report-row--header">
            <span>Metric</span>
            <span>Value</span>
            <span>Target</span>
          </div>
          {reportRows.map((row) => (
            <div key={row.metric} className="report-row">
              <span>{row.metric}</span>
              <span>{row.value}</span>
              <span>{row.target}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="panel panel--wide">
        <div className="panel__header">
          <h3>Executive insights</h3>
        </div>
        <div className="panel__card">
          <h4>Forecasting performance</h4>
          <p>The platform is maintaining above 90% forecast accuracy across key operational lines, with XGBoost and Prophet models showing strong trend and spike detection.</p>
        </div>
        <div className="panel__card">
          <h4>Anomaly detection</h4>
          <p>Anomaly precision remains above 85% for active operations. Investigation should continue on sensor drift in Zone 3 and cooling system inefficiencies.</p>
        </div>
        <div className="panel__card">
          <h4>Resilience recommendations</h4>
          <p>Leverage predictive maintenance and workload redistribution during peak windows to lower failure probability and cost exposure.</p>
        </div>
      </section>
    </main>
  );
}

export default Reports;
