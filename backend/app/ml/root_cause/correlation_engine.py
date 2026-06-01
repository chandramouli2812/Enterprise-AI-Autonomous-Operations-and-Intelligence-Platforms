import pandas as pd

class CorrelationAnalyzer:

    def generate_correlation(self, df):
        return df.corr()