"""
Service layer for the Prophet-based trend forecaster model.
Fetches data via trend_forecaster's dataset_creator, runs Prophet, and returns a structured response.
"""
from __future__ import annotations

from datetime import date
from typing import List

from models.schemas import PricePoint, TrendForecastPoint, TrendForecastResponse
from models.trend_forecaster.dataset_creator import fetch_data
from models.trend_forecaster.forecaster import Forecaster


VALID_TREND_PERIODS = {"1y", "2y", "5y"}


def get_trend_forecast(
    symbol: str,
    period: str = "5y",
    horizon_days: int = 30,
) -> TrendForecastResponse:
    """
    Run the trend forecaster (Prophet) for the given symbol.
    Fetches historical data, fits Prophet, and returns history + forecast + insights.
    """
    symbol = symbol.upper().strip()
    if period not in VALID_TREND_PERIODS:
        raise ValueError(
            f"Unsupported period '{period}'. Use one of: {', '.join(sorted(VALID_TREND_PERIODS))}."
        )
    if horizon_days <= 0 or horizon_days > 90:
        raise ValueError("horizon_days must be between 1 and 90.")

    # 1. Fetch data (writes to data/historical/{symbol}.csv relative to cwd)
    df = fetch_data(ticker_symbol=symbol, period=period, interval="1d")
    if df is None:
        raise ValueError(
            f"No historical data found for symbol '{symbol}'. Check the symbol and try again."
        )

    # 2. Run Prophet via Forecaster (reads from data/historical/{symbol}.csv)
    forecaster = Forecaster(symbol)
    if not forecaster.load_data():
        raise ValueError(f"Failed to load data for {symbol} after fetch.")

    forecast_df = forecaster.run_prophet(periods=horizon_days)
    if forecast_df is None:
        raise ValueError(f"Forecast failed for {symbol}.")

    # 3. Build history from forecaster's df (already has ds, y)
    history: List[PricePoint] = []
    for _, row in forecaster.df.iterrows():
        ds = row["ds"]
        d = ds.date() if hasattr(ds, "date") else date.fromisoformat(str(ds)[:10])
        history.append(PricePoint(date=d, close=float(row["y"])))

    # 4. Build forecast points from the last horizon_days rows (future only)
    forecast_tail = forecast_df.tail(horizon_days)
    forecast_points: List[TrendForecastPoint] = []
    for _, row in forecast_tail.iterrows():
        ds = row["ds"]
        d = ds.date() if hasattr(ds, "date") else date.fromisoformat(str(ds)[:10])
        lower = float(row["yhat_lower"]) if "yhat_lower" in row else None
        upper = float(row["yhat_upper"]) if "yhat_upper" in row else None
        forecast_points.append(
            TrendForecastPoint(
                date=d,
                value=float(row["yhat"]),
                lower=lower,
                upper=upper,
            )
        )

    # 5. Insights text from forecaster
    insights = forecaster.get_insights()

    return TrendForecastResponse(
        symbol=symbol,
        period_used=period,
        horizon_days=horizon_days,
        history=history,
        forecast=forecast_points,
        insights=insights,
    )
