import API from './api';

export const getHealth = async () => {
  const response = await API.get('/');
  return response.data;
};

export const trainModel = async () => {
  const response = await API.get('/train-model');
  return response.data;
};

export const detectAnomaly = async () => {
  const response = await API.get('/detect-anomaly');
  return response.data;
};

export const getAnomalySummary = async () => {
  const response = await API.get('/anomaly/summary');
  return response.data;
};

export const getForecastModels = async () => {
  const response = await API.get('/forecast/models');
  return response.data;
};

export const getBestForecastModel = async () => {
  const response = await API.get('/forecast/best-model');
  return response.data;
};

export const getForecast = async (horizon, model) => {
  const response = await API.post('/forecast', { horizon, model });
  return response.data;
};

export const simulateScenario = async (scenario) => {
  const response = await API.post('/simulate', { scenario });
  return response.data;
};

export const getTenantOverview = async (tenantId) => {
  const response = await API.get(`/tenant/${tenantId}`);
  return response.data;
};

export const predictPower = async (payload) => {
  const response = await API.post('/predict', payload);
  return response.data;
};
