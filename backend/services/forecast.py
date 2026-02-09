from __future__ import annotations

from datetime import timedelta
from typing import List

import numpy as np
import pandas as pd
from statsmodels.tsa.arima.model import ARIMA

from models.schemas import ForecastPoint, ForecastResponse, PricePoint
from services.data_fetcher import fetch_price_history


def _fit_arima_and_forecast(closes: List[float], horizon_days: int) -> List[float]:
    """
    Fit a very small ARIMA model and produce a simple forecast.
    This is intentionally lightweight and educational, not optimized.
    """
    series = pd.Series(closes)

    # Basic differencing to reduce issues; small, fixed-order ARIMA(1,1,1).
    # In a real system you would tune/order-select; here we keep it simple.
    model = ARIMA(series, order=(1, 1, 1))
    fitted = model.fit()
    forecast = fitted.forecast(steps=horizon_days)
    return forecast.tolist()


def generate_forecast(symbol: str, period: str = "3mo", horizon_days: int = 7) -> ForecastResponse:
    """
    Generate a short-horizon forecast for a stock using a simple ARIMA model.
    Returns both the recent history and the forecast, plus explanations.
    """
    if horizon_days <= 0 or horizon_days > 30:
        raise ValueError("horizon_days must be between 1 and 30 for this educational demo.")

    history_resp = fetch_price_history(symbol=symbol, period=period)
    history_points: List[PricePoint] = history_resp.points

    if len(history_points) < 30:
        raise ValueError("Not enough data to create a meaningful forecast (need at least 30 daily points).")

    closes = [p.close for p in history_points]
    forecast_values = _fit_arima_and_forecast(closes, horizon_days=horizon_days)

    last_date = history_points[-1].date
    forecast_points: List[ForecastPoint] = []
    for i, value in enumerate(forecast_values, start=1):
        forecast_points.append(
            ForecastPoint(
                date=last_date + timedelta(days=i),
                value=float(value),
            )
        )

    explanation = (
        "This trend forecast is based on a simple ARIMA time-series model applied to recent daily closing prices. "
        "It is intended purely for learning how trends can be modeled and should not be interpreted as a prediction "
        "or guarantee of future prices."
    )

    data_used = (
        f"Used {len(history_points)} recent daily closing prices for {history_resp.symbol} "
        f"over period '{history_resp.period}'."
    )

    metrics_considered = [
        "Recent daily closing prices",
        "Short-horizon ARIMA model output",
        "Recent volatility and trend direction (implicitly captured by the model)",
    ]

    return ForecastResponse(
        symbol=history_resp.symbol,
        period_used=history_resp.period,
        horizon_days=horizon_days,
        history=history_points,
        forecast=forecast_points,
        explanation=explanation,
        data_used=data_used,
        metrics_considered=metrics_considered,
    )

