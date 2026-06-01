import os
import joblib
import pandas as pd

from prophet import Prophet


class ProphetForecastModel:

    def __init__(self):

        self.model_path = "saved_models/prophet_model.pkl"

        self.model = Prophet()

    def train(
        self,
        y_train
    ):

        df = pd.DataFrame({
            "ds": pd.date_range(
                start="2020-01-01",
                periods=len(y_train),
                freq="H"
            ),
            "y": y_train.values
        })

        self.model.fit(df)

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

        future = self.model.make_future_dataframe(
            periods=steps,
            freq="H"
        )

        forecast = self.model.predict(future)

        return forecast["yhat"].tail(steps).values