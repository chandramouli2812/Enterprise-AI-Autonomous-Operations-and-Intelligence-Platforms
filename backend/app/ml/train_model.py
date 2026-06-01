import pandas as pd
from sklearn.ensemble import lstm
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_absolute_error
from app.ml.preprocessing.cleaning import DataCleaner
# from app.ml.root_cause.correlation_engine import CorrelationAnalyzer

class TrainModel:

    def run_training(self):

        # =========================
        # LOAD DATASET
        # =========================

        df = pd.read_csv(
            "dataset/household_power_consumption.csv",
            sep=';',
            low_memory=False
        )

        # =========================
        # CLEAN DATA
        # =========================

        df = df.replace('?', pd.NA)

        df = DataCleaner().clean(df)

        # =========================
        # CONVERT DATATYPES
        # =========================

        df['Global_active_power'] = df['Global_active_power'].astype(float)
        df['Voltage'] = df['Voltage'].astype(float)

        # =========================
        # FEATURES + TARGET
        # =========================

        X = df[
    [
        'Voltage',
        'Global_reactive_power',
        'Sub_metering_1',
        'Sub_metering_2',
        'Sub_metering_3'
    ]
]
        y = df['Global_active_power']

        # =========================
        # TRAIN TEST SPLIT
        # =========================

        X_train, X_test, y_train, y_test = train_test_split(
            X,
            y,
            test_size=0.2,
            random_state=42
        )

        # =========================
        # MODEL
        # =========================

        model = lstm()

        model.fit(X_train, y_train)

        predictions = model.predict(X_test)

        # =========================
        # EVALUATION
        # =========================

        mae = mean_absolute_error(
            y_test,
            predictions
        )

        return {
            "message": "Training completed",
            "MAE": mae
        }