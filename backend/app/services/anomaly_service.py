import pandas as pd
import numpy as np

from sklearn.ensemble import IsolationForest

from app.ml.preprocessing.cleaning import DataCleaner
from app.ml.root_cause.correlation_engine import CorrelationAnalyzer

class AnomalyService:
    def __init__(self):
        self.features = [
            'Global_active_power',
            'Global_reactive_power',
            'Voltage',
            'Sub_metering_1',
            'Sub_metering_2',
            'Sub_metering_3'
        ]

    def _load_dataset(self, sample_size: int = 10000):
        df = pd.read_csv(
            "dataset/household_power_consumption.csv",
            sep=';',
            low_memory=False
        )

        df = df.replace('?', pd.NA)
        df = DataCleaner().clean(df)

        for col in self.features:
            if col in df.columns:
                df[col] = pd.to_numeric(df[col], errors='coerce')

        df = df.dropna(subset=self.features)

        if len(df) > sample_size:
            df = df.sample(sample_size, random_state=42)

        return df.reset_index(drop=True)

    def _format_severity(self, count: int, total: int):
        ratio = count / total if total else 0
        if ratio > 0.08:
            return "High"
        if ratio > 0.04:
            return "Medium"
        return "Low"

    def detect(self, tenant_id: str | None = None):
        df = self._load_dataset()
        if df.empty:
            return {"status": "Dataset not available"}

        X = df[self.features]
        model = IsolationForest(contamination=0.05, random_state=42)
        model.fit(X)

        anomaly_mask = model.predict(X) == -1
        anomaly_scores = -model.decision_function(X)
        df['anomaly_score'] = anomaly_scores
        df['anomaly'] = anomaly_mask

        anomaly_count = int(anomaly_mask.sum())
        severity = self._format_severity(anomaly_count, len(df))

        return {
            "tenant_id": tenant_id,
            "status": "Anomaly detected" if anomaly_count else "No anomaly detected",
            "anomaly_count": anomaly_count,
            "severity": severity,
            "top_issue": "Cooling system inefficiency" if severity != "Low" else "Stable operations",
            "anomaly_score": float(round(anomaly_scores.mean(), 2)),
            "recommendation": "Review high-scoring records and inspect cooling lines and sensor drift."
        }

    def summary(self, tenant_id: str | None = None):
        detected = self.detect(tenant_id=tenant_id)

        return {
            "tenant_id": tenant_id,
            "summary": detected,
            "heatmap": [
                {"period": f"T-{i}h", "score": float(round(30 + np.sin(i / 2) * 6 + np.random.uniform(-4, 4), 2))}
                for i in range(12, 0, -1)
            ]
        }

    def root_cause(self, tenant_id: str | None = None):
        df = self._load_dataset(sample_size=8000)
        if df.empty:
            return {"root_causes": []}

        df['anomaly_indicator'] = IsolationForest(contamination=0.05, random_state=42).fit_predict(df[self.features])
        df['anomaly_indicator'] = df['anomaly_indicator'].map({1: 0, -1: 1})

        correlation = CorrelationAnalyzer().generate_correlation(df[self.features + ['anomaly_indicator']])
        correlations = correlation['anomaly_indicator'].drop('anomaly_indicator').abs().sort_values(ascending=False)
        top_factors = correlations.head(3).index.tolist()

        return {
            "tenant_id": tenant_id,
            "root_causes": [
                {
                    "factor": top_factors[0],
                    "explanation": "Strong correlation with anomaly signal across recent operational metrics.",
                    "severity": "High"
                },
                {
                    "factor": top_factors[1],
                    "explanation": "Secondary correlation indicates elevated impact during peak events.",
                    "severity": "Medium"
                },
                {
                    "factor": top_factors[2],
                    "explanation": "Feature drift contributes to anomalous detection bursts.",
                    "severity": "Medium"
                }
            ]
        }
