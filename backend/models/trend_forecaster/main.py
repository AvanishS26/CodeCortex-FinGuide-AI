import sys
from dataset_creator import fetch_data
from forecaster import Forecaster

def main():
    if len(sys.argv) < 2:
        print("Usage: python main.py <TICKER_SYMBOL>")
        ticker_symbol = "MSFT" # Default for now
        print(f"No ticker provided, defaulting to {ticker_symbol}")
    else:
        ticker_symbol = sys.argv[1].upper()

    # 1. Fetch Data
    df = fetch_data(ticker_symbol)
    if df is None:
        print(f"Failed to fetch data for {ticker_symbol}. Exiting.")
        return

    # 2. Run Forecasting
    forecaster = Forecaster(ticker_symbol)
    forecast = forecaster.run_prophet(periods=30) # 30 days forecast
    
    # Check if we have enough data for LSTM (e.g., > 500 days)
    if len(df) > 500:
        forecaster.run_lstm(epochs=5) # Run a few epochs for demo
    
    if forecast is not None:
        # 3. Interpretation & Explainability
        print("\n--- Innovio Forecast Insights ---")
        print(forecaster.get_insights())
        print("----------------------------------\n")
        
        # Optionally save plot
        plot_path = f"data/metadata/{ticker_symbol}_forecast.png"
        forecaster.plot_forecast(save_path=plot_path)
    else:
        print("Forecasting failed.")

if __name__ == "__main__":
    main()
