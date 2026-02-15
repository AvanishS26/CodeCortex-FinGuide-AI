import yfinance as yf
import pandas as pd
import json
import os
from pathlib import Path

def fetch_data(ticker_symbol: str, period: str = "5y", interval: str = "1d"):
    """
    Fetches historical OHLCV data and metadata for a given ticker.
    Saves them to the data/ directory.
    """
    print(f"Fetching data for {ticker_symbol}...")
    
    # Ensure directories exist
    os.makedirs("data/historical", exist_ok=True)
    os.makedirs("data/metadata", exist_ok=True)
    
    ticker = yf.Ticker(ticker_symbol)
    
    # 1. Fetch Metadata
    try:
        info = ticker.info
        metadata_path = Path(f"data/metadata/{ticker_symbol}.json")
        with open(metadata_path, "w") as f:
            json.dump(info, f, indent=4)
        print(f"Metadata saved to {metadata_path}")
    except Exception as e:
        print(f"Error fetching metadata: {e}")

    # 2. Fetch Historical Data
    try:
        df = ticker.history(period=period, interval=interval)
        if df.empty:
            print(f"No historical data found for {ticker_symbol}.")
            return None
        
        # Validation: Ensure Date and Close exist
        # yfinance history returns a DF with DatetimeIndex
        df = df.reset_index()
        required_cols = ['Date', 'Close']
        if not all(col in df.columns for col in required_cols):
            print(f"Missing required columns in {ticker_symbol} data.")
            return None
            
        historical_path = Path(f"data/historical/{ticker_symbol}.csv")
        df.to_csv(historical_path, index=False)
        print(f"Historical data saved to {historical_path}")
        return df
    except Exception as e:
        print(f"Error fetching historical data: {e}")
        return None

if __name__ == "__main__":
    # Default to MSFT for demonstration
    fetch_data("MSFT")

    