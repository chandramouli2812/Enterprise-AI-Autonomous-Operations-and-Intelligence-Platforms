export const actualSeries = Array.from({ length: 24 }, (_, index) => ({
  timestamp: `T-${23 - index}h`,
  value: Math.round(380 + Math.sin(index / 3) * 30 + Math.random() * 18),
}));

export const forecastSeries = actualSeries.map((point, index) => ({
  timestamp: `T+${index + 1}h`,
  value: Math.round(point.value * (1 + (Math.sin((index + 1) / 4) * 0.08 + 0.04))),
  lower: Math.round(point.value * 0.92),
  upper: Math.round(point.value * 1.12),
}));

export const modelComparisons = [
  { model: 'Prophet', accuracy: '91.8%', latency: '176ms', notes: 'Seasonal baseline with strong trend capture' },
  { model: 'ARIMA', accuracy: '88.4%', latency: '142ms', notes: 'Best for stable seasonality' },
  { model: 'XGBoost', accuracy: '93.1%', latency: '194ms', notes: 'Strong spike detection' },
  { model: 'LSTM', accuracy: '90.2%', latency: '238ms', notes: 'Good for long-range patterns' },
];

export const anomalyHistory = Array.from({ length: 14 }, (_, index) => ({
  period: `Day ${index + 1}`,
  score: Math.round(12 + Math.sin(index * 1.2) * 8 + Math.random() * 6),
  count: Math.round(1 + Math.abs(Math.sin(index / 2) * 2) + Math.random() * 3),
}));

export const optimizationRecommendations = [
  {
    title: 'Dynamic cooling redistribution',
    summary: 'Shift 18% of cooling load from Facility A to Facility C between 1–4 PM.',
    impact: '18% energy savings',
    risk: 'Low',
  },
  {
    title: 'Staggered workforce deployment',
    summary: 'Deploy analysts earlier at Facility B to reduce peak load risk.',
    impact: '12% throughput improvement',
    risk: 'Medium',
  },
  {
    title: 'Predictive maintenance window',
    summary: 'Schedule service for Device Group X within the next 48 hours.',
    impact: 'Reduces failure probability by 21%',
    risk: 'Low',
  },
];

export const rootCauses = [
  {
    title: 'Cooling system inefficiency',
    description: 'Higher energy load correlates with reduced chiller efficiency in Facility A.',
    severity: 'High',
  },
  {
    title: 'Sensor drift in Zone 3',
    description: 'Temperature sensors show inconsistent readings during peak hours.',
    severity: 'Medium',
  },
  {
    title: 'Resource imbalance',
    description: 'Underutilized compute in Region C amplifies load spikes in Region A.',
    severity: 'Medium',
  },
];

export const simulationScenarios = [
  { id: 'sudden_traffic_spike', title: 'Sudden traffic spike', description: 'Simulate a rapid load surge in Facility A.' },
  { id: 'facility_shutdown', title: 'Facility shutdown', description: 'Evaluate impact of taking one facility offline.' },
  { id: 'extreme_weather', title: 'Extreme weather', description: 'Test response to severe environmental conditions.' },
  { id: 'device_failure', title: 'Device failure', description: 'Simulate device group failure and redundancy impacts.' },
  { id: 'workforce_reduction', title: 'Workforce reduction', description: 'Assess reduced staffing availability effects.' },
  { id: 'demand_surge', title: 'Demand surge', description: 'Forecast the effect of a sudden demand increase.' },
  { id: 'supply_chain_delay', title: 'Supply chain delay', description: 'Analyze delays in supply chain and resource allocation.' },
];

export const reportRows = [
  { metric: 'Forecast accuracy', value: '92.1%', target: '>= 90%' },
  { metric: 'Anomaly detection precision', value: '87.5%', target: '>= 85%' },
  { metric: 'Model retraining cadence', value: 'Weekly', target: 'Weekly' },
  { metric: 'Resource efficiency', value: '88%', target: '>= 85%' },
  { metric: 'Operational downtime risk', value: '2.4%', target: '< 5%' },
];

export const tenantProfiles = [
  { id: 'tenant-1', name: 'North Operations', role: 'Operations Manager' },
  { id: 'tenant-2', name: 'South Command', role: 'Analyst' },
  { id: 'tenant-3', name: 'Enterprise HQ', role: 'Super Admin' },
];
