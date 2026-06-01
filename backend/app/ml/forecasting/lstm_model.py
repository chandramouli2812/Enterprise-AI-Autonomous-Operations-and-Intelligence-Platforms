import numpy as np
import pandas as pd

from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import LSTM, Dense
from tensorflow.keras.models import save_model

from sklearn.model_selection import train_test_split
from sklearn.preprocessing import MinMaxScaler
from sklearn.metrics import (
    mean_absolute_error,
    mean_squared_error,
    r2_score
)

import joblib


class LSTMForecastModel:

    def train(self, df):

        # =====================================
        # FEATURES
        # =====================================

        X = df[
            [
                "Voltage",
                "Global_reactive_power",
                "Sub_metering_1",
                "Sub_metering_2",
                "Sub_metering_3"
            ]
        ]

        # =====================================
        # TARGET
        # =====================================

        y = df["Global_active_power"]

        # =====================================
        # SCALE DATA
        # =====================================

        scaler = MinMaxScaler()

        X_scaled = scaler.fit_transform(X)

        # SAVE SCALER
        joblib.dump(
            scaler,
            "saved_models/lstm_scaler.pkl"
        )

        # =====================================
        # RESHAPE FOR LSTM
        # =====================================

        X_reshaped = np.reshape(
            X_scaled,
            (
                X_scaled.shape[0],
                X_scaled.shape[1],
                1
            )
        )

        # =====================================
        # SPLIT
        # =====================================

        X_train, X_test, y_train, y_test = train_test_split(
            X_reshaped,
            y,
            test_size=0.2,
            random_state=42
        )

        # =====================================
        # MODEL
        # =====================================

        model = Sequential()

        model.add(
            LSTM(
                64,
                input_shape=(
                    X_train.shape[1],
                    X_train.shape[2]
                )
            )
        )

        model.add(Dense(1))

        # =====================================
        # COMPILE
        # =====================================

        model.compile(
            optimizer='adam',
            loss='mse'
        )

        # =====================================
        # TRAIN
        # =====================================

        model.fit(
            X_train,
            y_train,
            epochs=2,
            batch_size=32
        )

        # =====================================
        # PREDICT
        # =====================================

        predictions = model.predict(X_test)

        # =====================================
        # SAVE MODEL
        # =====================================

        model.save(
            "saved_models/lstm_power_forecast_model.keras"
        )

        # =====================================
        # METRICS
        # =====================================

        mae = mean_absolute_error(
            y_test,
            predictions
        )

        mse = mean_squared_error(
            y_test,
            predictions
        )

        rmse = np.sqrt(mse)

        r2 = r2_score(
            y_test,
            predictions
        )

        # =====================================
        # RETURN
        # =====================================

        return {
            "model": "LSTM",
            "MAE": float(mae),
            "MSE": float(mse),
            "RMSE": float(rmse),
            "R2": float(r2)
        }