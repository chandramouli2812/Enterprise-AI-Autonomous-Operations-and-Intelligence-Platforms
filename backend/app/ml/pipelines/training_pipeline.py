import pandas as pd
import joblib

from sklearn.model_selection import train_test_split

from app.ml.preprocessing.cleaning import DataCleaner
from app.ml.forecasting.random_forest_model import RandomForestModel
from app.ml.forecasting.xgboost_model import XGBoostForecastModel
from app.ml.utils.metrics import ModelMetrics


class TrainingPipeline:

    def run(self):

        # ======================
        # LOAD DATASET
        # ======================

        df = pd.read_csv(
            "dataset/household_power_consumption.csv",
            sep=';',
            low_memory=False
        )

        # ======================
        # CLEAN DATA
        # ======================

        df = df.replace('?', pd.NA)

        df = DataCleaner().clean(df)

        # ======================
        # NUMERIC CONVERSION
        # ======================

        numeric_columns = [
            'Global_active_power',
            'Global_reactive_power',
            'Voltage',
            'Sub_metering_1',
            'Sub_metering_2',
            'Sub_metering_3'
        ]

        for col in numeric_columns:

            df[col] = pd.to_numeric(
                df[col],
                errors='coerce'
            )

        df = df.dropna()

        # ======================
        # REDUCE DATASET SIZE
        # ======================

        df = df.sample(
            n=50000,
            random_state=42
        )

        # ======================
        # FEATURES + TARGET
        # ======================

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

        # ======================
        # TRAIN TEST SPLIT
        # ======================

        X_train, X_test, y_train, y_test = train_test_split(
            X,
            y,
            test_size=0.2,
            random_state=42
        )

        # ======================
        # RESULTS
        # ======================

        results = {}

        # ======================
        # RANDOM FOREST
        # ======================

        try:

            rf_model = RandomForestModel()

            rf_model.train(
                X_train,
                y_train
            )

            rf_predictions = rf_model.predict(X_test)

            rf_metrics = ModelMetrics().evaluate(
                y_test,
                rf_predictions
            )

            results["random_forest"] = rf_metrics

            # SAVE MODEL

            joblib.dump(
                rf_model.get_model(),
                "saved_models/random_forest_model.pkl"
            )

        except Exception as e:

            results["random_forest"] = {
                "error": str(e)
            }

        # ======================
        # XGBOOST
        # ======================

        try:

            xgb_model = XGBoostForecastModel()

            xgb_model.train(
                X_train,
                y_train
            )

            xgb_predictions = xgb_model.predict(X_test)

            xgb_metrics = ModelMetrics().evaluate(
                y_test,
                xgb_predictions
            )

            results["xgboost"] = xgb_metrics

            # SAVE MODEL

            joblib.dump(
                xgb_model.get_model(),
                "saved_models/xgboost_model.pkl"
            )

        except Exception as e:

            results["xgboost"] = {
                "error": str(e)
            }

        # ======================
        # FINAL RESPONSE
        # ======================

        return {
            "message": "Training completed",
            "results": results
        }