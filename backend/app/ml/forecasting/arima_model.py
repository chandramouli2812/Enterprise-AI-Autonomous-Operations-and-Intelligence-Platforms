import os
import joblib

from statsmodels.tsa.arima.model import ARIMA


class ARIMAForecastModel:

    def __init__(self):

        self.model_path = "saved_models/arima_model.pkl"

        self.model = None

    def train(
        self,
        y_train
    ):

        self.model = ARIMA(
            y_train,
            order=(5, 1, 0)
        ).fit()

        os.makedirs(
            "saved_models",
            exist_ok=True
        )

        joblib.dump(
            self.model,
            self.model_path
        )

    def predict(
        self,
        steps
    ):

        return self.model.forecast(
            steps=steps
        )