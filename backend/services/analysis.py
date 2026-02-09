from __future__ import annotations

from typing import List

import numpy as np
import pandas as pd

from models.schemas import RiskLevel, RiskResponse
from services.data_fetcher import fetch_price_history


def compute_risk_profile(symbol: str, period: str = "3mo") -> RiskResponse:
    """
    Compute simple volatility and recent return metrics and bucket them into a
    human-friendly risk category.
    """
    hist = fetch_price_history(symbol=symbol, period=period)
    closes = [p.close for p in hist.points]

    if len(closes) < 10:
        raise ValueError("Not enough data to compute risk (need at least 10 data points).")

    series = pd.Series(closes)
    daily_returns = series.pct_change().dropna()

    volatility = float(daily_returns.std())  # daily volatility
    recent_return = float((series.iloc[-1] / series.iloc[0]) - 1.0)

    # Very simple volatility-based bucketing; purely educational.
    if volatility < 0.015:
        risk_level = RiskLevel.low
        level_expl = "Daily price moves have been relatively small on average."
    elif volatility < 0.035:
        risk_level = RiskLevel.medium
        level_expl = "Daily price moves have been moderate, with some ups and downs."
    else:
        risk_level = RiskLevel.high
        level_expl = "Daily price moves have been relatively large and more unpredictable."

    explanation = (
        f"Over the selected period, the estimated daily volatility is {volatility:.2%} and the "
        f"overall price change is {recent_return:.2%}. {level_expl} This simple score highlights "
        "how much the price has tended to move around, which is one way to think about risk."
    )

    data_used = (
        f"Used {len(series)} daily closing prices for {hist.symbol} over period '{hist.period}'. "
        f"Computed {len(daily_returns)} daily returns."
    )

    metrics_considered = [
        "Daily percentage returns",
        "Standard deviation of daily returns (volatility)",
        "Total return over the selected period",
    ]

    return RiskResponse(
        symbol=hist.symbol,
        period_used=hist.period,
        volatility=volatility,
        recent_return=recent_return,
        risk_level=risk_level,
        explanation=explanation,
        data_used=data_used,
        metrics_considered=metrics_considered,
    )

