from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import Dense

class AutoEncoder:

    def build(self, input_dim):

        model = Sequential([
            Dense(64, activation='relu', input_dim=input_dim),
            Dense(32, activation='relu'),
            Dense(64, activation='relu'),
            Dense(input_dim, activation='sigmoid')
        ])

        model.compile(
            optimizer='adam',
            loss='mse'
        )

        return model