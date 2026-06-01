import { useState } from 'react';
import SectionHeader from '../components/SectionHeader';
import { simulationScenarios } from '../data/mockData';
import { simulateScenario } from '../api/analytics';

function Simulation() {
  const [selectedScenario, setSelectedScenario] = useState(simulationScenarios[0].id);
  const [simulationResult, setSimulationResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const onRunSimulation = async () => {
    setLoading(true);
    try {
      const result = await simulateScenario(selectedScenario);
      setSimulationResult(result);
    } catch (error) {
      setSimulationResult({ error: 'Simulation service unavailable' });
    } finally {
      setLoading(false);
    }
  };

  const scenario = simulationScenarios.find((item) => item.id === selectedScenario);

  return (
    <main className="page-shell">
      <SectionHeader
        title="Scenario Simulation & Digital Twin"
        description="Run enterprise-scale simulations and estimate impact for different operational events."
      />

      <section className="panel panel--controls">
        <div className="panel__group">
          <label>Scenario</label>
          <select value={selectedScenario} onChange={(event) => setSelectedScenario(event.target.value)}>
            {simulationScenarios.map((scenarioItem) => (
              <option key={scenarioItem.id} value={scenarioItem.id}>
                {scenarioItem.title}
              </option>
            ))}
          </select>
        </div>
        <div className="panel__group">
          <p className="card-label">Scenario summary</p>
          <p>{scenario?.description}</p>
          <button className="button button--primary" onClick={onRunSimulation} disabled={loading}>
            {loading ? 'Running simulation…' : 'Run simulation'}
          </button>
        </div>
      </section>

      {simulationResult ? (
        <section className="panel panel--grid">
          <div className="panel__section panel__section--wide">
            <div className="panel__header"><h3>Simulation result</h3></div>
            <div className="panel__card">
              <p className="card-label">Scenario</p>
              <h4>{simulationResult.scenario}</h4>
              <p>{simulationResult.summary}</p>
              <div className="tag-grid">
                <span className="tag tag--primary">Cost change: {simulationResult.estimated_cost_change}</span>
                <span className="tag tag--secondary">Efficiency shift: {simulationResult.expected_efficiency_shift}</span>
              </div>
            </div>
          </div>

          <div className="panel__section panel__section--summary">
            <div className="panel__card panel__card--compact">
              <p className="card-label">Failure probability</p>
              <h4>{simulationResult.failure_probability}</h4>
            </div>
            <div className="panel__card panel__card--compact">
              <p className="card-label">Resource consumption</p>
              <h4>{simulationResult.resource_consumption_change}</h4>
            </div>
            <div className="panel__card panel__card--compact">
              <p className="card-label">Recommendation</p>
              <p>{simulationResult.recommendation}</p>
            </div>
          </div>
        </section>
      ) : null}
    </main>
  );
}

export default Simulation;
