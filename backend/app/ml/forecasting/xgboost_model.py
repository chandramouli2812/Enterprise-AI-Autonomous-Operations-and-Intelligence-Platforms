import os
import joblib

from xgboost import XGBRegressor


class XGBoostForecastModel:

    def __init__(self):

        self.model_path = "saved_models/xgboost_model.pkl"

        self.model = XGBRegressor(
            n_estimators=100,
            learning_rate=0.1,
            max_depth=6,
            random_state=42
        )

    # =========================
    # TRAIN
    # =========================

    def train(
        self,
        X_train,
        y_train
    ):

        self.model.fit(
            X_train,
            y_train
        )

        os.makedirs(
            "saved_models",
            exist_ok=True
        )

        joblib.dump(
            self.model,
            self.model_path
        )

    # =========================
    # PREDICT
    # =========================

    def predict(
        self,
        X_test
    ):

        return self.model.predict(X_test)

    # =========================
    # GET MODEL
    # =========================

    def get_model(self):

        return self.model