import pandas as pd

class FeatureEngineer:

    def create_time_features(self, df):
        df['hour'] = df['timestamp'].dt.hour
        df['day'] = df['timestamp'].dt.day
        df['month'] = df['timestamp'].dt.month
        return df

    def rolling_average(self, df):
        df['rolling_avg'] = df['usage'].rolling(window=3).mean()
        return df

    def generate_features(self, df):
        df = self.create_time_features(df)
        df = self.rolling_average(df)
        return df