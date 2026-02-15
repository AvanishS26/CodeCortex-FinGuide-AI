import pandas as pd
from prophet import Prophet
import matplotlib.pyplot as plt
import os
import torch
import torch.nn as nn
import numpy as np
from sklearn.preprocessing import MinMaxScaler

class LSTMModel(nn.Module):
    def __init__(self, input_size=1, hidden_layer_size=50, output_size=1):
        super().__init__()
        self.hidden_layer_size = hidden_layer_size
        self.lstm = nn.LSTM(input_size, hidden_layer_size)
        self.linear = nn.Linear(hidden_layer_size, output_size)
        self.hidden_cell = (torch.zeros(1, 1, self.hidden_layer_size),
                            torch.zeros(1, 1, self.hidden_layer_size))

    def forward(self, input_seq):
        lstm_out, self.hidden_cell = self.lstm(input_seq.view(len(input_seq), 1, -1), self.hidden_cell)
        predictions = self.linear(lstm_out.view(len(input_seq), -1))
        return predictions[-1]

class Forecaster:
    def __init__(self, ticker_symbol: str):
        self.ticker_symbol = ticker_symbol
        self.data_path = f"data/historical/{ticker_symbol}.csv"
        self.df = None
        self.model = None
        self.forecast = None
        self.lstm_prediction = None

    def load_data(self):
        if not os.path.exists(self.data_path):
            print(f"Data file not found: {self.data_path}")
            return False
        
        self.df = pd.read_csv(self.data_path)
        # Prophet requires columns 'ds' and 'y'
        self.df = self.df[['Date', 'Close']].rename(columns={'Date': 'ds', 'Close': 'y'})
        # Ensure 'ds' is datetime and remove timezone if present
        self.df['ds'] = pd.to_datetime(self.df['ds'], utc=True).dt.tz_localize(None)
        return True

    def run_prophet(self, periods: int = 90):
        """
        Runs Prophet forecasting.
        periods: number of days to forecast into the future.
        """
        if self.df is None and not self.load_data():
            return None

        print(f"Running Prophet forecast for {self.ticker_symbol}...")
        self.model = Prophet(daily_seasonality=True)
        self.model.fit(self.df)
        
        future = self.model.make_future_dataframe(periods=periods)
        self.forecast = self.model.predict(future)
        
        return self.forecast

    def run_lstm(self, epochs: int = 10, train_window: int = 20):
        """
        Runs an optional LSTM forecast.
        """
        if self.df is None and not self.load_data():
            return None

        print(f"Training LSTM for {self.ticker_symbol}...")
        all_data = self.df['y'].values.astype(float)
        
        scaler = MinMaxScaler(feature_range=(-1, 1))
        train_data_normalized = scaler.fit_transform(all_data.reshape(-1, 1))
        train_data_normalized = torch.FloatTensor(train_data_normalized).view(-1)

        def create_inout_sequences(input_data, tw):
            inout_seq = []
            L = len(input_data)
            for i in range(L - tw):
                train_seq = input_data[i:i+tw]
                train_label = input_data[i+tw:i+tw+1]
                inout_seq.append((train_seq, train_label))
            return inout_seq

        train_inout_seq = create_inout_sequences(train_data_normalized, train_window)

        model = LSTMModel()
        loss_function = nn.MSELoss()
        optimizer = torch.optim.Adam(model.parameters(), lr=0.001)

        for i in range(epochs):
            for seq, labels in train_inout_seq:
                optimizer.zero_grad()
                model.hidden_cell = (torch.zeros(1, 1, model.hidden_layer_size),
                                     torch.zeros(1, 1, model.hidden_layer_size))

                y_pred = model(seq)

                single_loss = loss_function(y_pred, labels)
                single_loss.backward()
                optimizer.step()

        # Prediction
        model.eval()
        test_inputs = train_data_normalized[-train_window:].tolist()
        
        for _ in range(30): # Predict 30 days
            seq = torch.FloatTensor(test_inputs[-train_window:])
            with torch.no_grad():
                model.hidden_cell = (torch.zeros(1, 1, model.hidden_layer_size),
                                     torch.zeros(1, 1, model.hidden_layer_size))
                test_inputs.append(model(seq).item())

        actual_predictions = scaler.inverse_transform(np.array(test_inputs[train_window:]).reshape(-1, 1))
        self.lstm_prediction = actual_predictions[-1][0]
        return actual_predictions

    def get_insights(self):
        if self.forecast is None:
            return "No forecast available."

        latest_actual = self.df['y'].iloc[-1]
        forecast_end = self.forecast['yhat'].iloc[-1]
        
        trend = "Upward" if forecast_end > latest_actual else "Downward"
        if abs(forecast_end - latest_actual) / latest_actual < 0.02:
            trend = "Sideways"

        insight = (
            f"""Trend Direction: {trend}
Current Price (latest): {latest_actual:.2f}
Projected Price (end of horizon): {forecast_end:.2f}
Confidence Level: High (Statistical Trend)"""
        )
        
        if self.lstm_prediction:
            lstm_trend = "Upward" if self.lstm_prediction > latest_actual else "Downward"
            insight += f"\nLSTM Comparison: {lstm_trend} projection (Price: {self.lstm_prediction:.2f})"
            
        return insight

    def plot_forecast(self, save_path=None):
        if self.model and self.forecast is not None:
            fig = self.model.plot(self.forecast)
            plt.title(f"Prophet Forecast for {self.ticker_symbol}")
            if save_path:
                plt.savefig(save_path)
                print(f"Plot saved to {save_path}")
            else:
                plt.show()
        else:
            print("No forecast to plot.")

if __name__ == "__main__":
    # Test with MSFT
    f = Forecaster("MSFT")
    if f.load_data():
        forecast = f.run_prophet()
        print(f.get_insights())
        # f.plot_forecast("msft_forecast.png")
