import pandas as pd


class DataCleaner:

    def remove_duplicates(self, df):
        return df.drop_duplicates()

    def handle_missing_values(self, df):
        return df.dropna()

    def fix_timestamps(self, df):

        if 'Date' in df.columns and 'Time' in df.columns:

            df['timestamp'] = pd.to_datetime(
                df['Date'] + ' ' + df['Time'],
                format='%d/%m/%Y %H:%M:%S',
                errors='coerce'
            )

        return df

    def clean(self, df):

        df = self.remove_duplicates(df)

        df = self.handle_missing_values(df)

        df = self.fix_timestamps(df)

        return df