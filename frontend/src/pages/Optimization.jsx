import SectionHeader from '../components/SectionHeader';
import { optimizationRecommendations } from '../data/mockData';

function Optimization() {
  return (
    <main className="page-shell">
      <SectionHeader
        title="AI Optimization Engine"
        description="Recommend strategies for cost reduction, load balancing, and capacity planning across your enterprise."
      />

      <section className="panel panel--grid">
        <div className="panel__section panel__section--wide">
          <div className="panel__header">
            <h3>Operational strategy scorecard</h3>
            <span>Prioritized recommendations ranked by impact and risk.</span>
          </div>
          <div className="strategy-grid">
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

        <div className="panel__section panel__section--summary">
          <div className="panel__header"><h3>Simulation summary</h3></div>
          <div className="panel__card">
            <p className="card-label">Estimated savings</p>
            <h4>Up to 21% cost reduction</h4>
            <p>Projected savings if the recommended load balancing and cooling adjustments are applied on schedule.</p>
          </div>
          <div className="panel__card panel__card--compact">
            <p className="card-label">Risk mitigation</p>
            <h4>Failure probability down 18%</h4>
            <p>Autonomous scheduling changes reduce overload and component stress across device groups.</p>
          </div>
          <div className="panel__card panel__card--compact">
            <p className="card-label">Resource allocation</p>
            <h4>Improved utilization</h4>
            <p>Dynamic scheduling and predictive maintenance align workloads with capacity constraints.</p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Optimization;
