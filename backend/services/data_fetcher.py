from __future__ import annotations

from datetime import datetime
from typing import List

import pandas as pd
import yfinance as yf

from models.schemas import PricePoint, StockHistoryResponse


VALID_PERIODS = {"1mo", "3mo", "6mo", "1y"}


def fetch_price_history(symbol: str, period: str = "1mo") -> StockHistoryResponse:
    """
    Fetch daily historical price data for a given symbol from yfinance.

    Returns a StockHistoryResponse with a simplified list of closing prices.
    """
    symbol = symbol.upper().strip()
    if period not in VALID_PERIODS:
        raise ValueError(f"Unsupported period '{period}'. Use one of: {', '.join(sorted(VALID_PERIODS))}.")

    ticker = yf.Ticker(symbol)
    # We use interval="1d" for daily closes.
    hist: pd.DataFrame = ticker.history(period=period, interval="1d")

    if hist.empty:
        raise ValueError(
            f"No historical data found for symbol '{symbol}'. "
            "Check the symbol and try a different period."
        )

    points: List[PricePoint] = []
    for idx, row in hist.iterrows():
        dt = idx.to_pydatetime() if hasattr(idx, "to_pydatetime") else datetime.fromisoformat(str(idx))
        points.append(
            PricePoint(
                date=dt.date(),
                close=float(row["Close"]),
            )
        )

    return StockHistoryResponse(symbol=symbol, period=period, points=points)

