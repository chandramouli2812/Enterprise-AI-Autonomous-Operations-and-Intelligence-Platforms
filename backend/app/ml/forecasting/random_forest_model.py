import os
import joblib

from sklearn.ensemble import RandomForestRegressor


class RandomForestModel:

    def __init__(self):

        self.model_path = "saved_models/random_forest_model.pkl"

        self.model = RandomForestRegressor(
            n_estimators=100,
            random_state=42
        )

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

    def predict(
        self,
        X_test
    ):

        return self.model.predict(X_test)

    def get_model(self):

        return self.model