from __future__ import annotations

from dataclasses import dataclass
from typing import Dict, List

import numpy as np
import pandas as pd

from models.schemas import (
    Horizon,
    RecommendationRequest,
    RecommendationsResponse,
    RiskLevel,
    StockRecommendation,
    UserRiskPreference,
)
from services.data_fetcher import fetch_price_history
from services.analysis import compute_risk_profile


@dataclass
class UniverseStock:
    symbol: str
    name: str


# A tiny, predefined stock universe for educational exploration only.
UNIVERSE: List[UniverseStock] = [
    UniverseStock("AAPL", "Apple Inc."),
    UniverseStock("MSFT", "Microsoft Corporation"),
    UniverseStock("TSLA", "Tesla, Inc."),
    UniverseStock("JPM", "JPMorgan Chase & Co."),
    UniverseStock("JNJ", "Johnson & Johnson"),
    UniverseStock("WMT", "Walmart Inc."),
]


def _volatility_and_trend(symbol: str, period: str = "3mo") -> Dict[str, float]:
    """
    Helper to compute volatility and a simple linear trend slope for a symbol.
    """
    hist = fetch_price_history(symbol=symbol, period=period)
    closes = [p.close for p in hist.points]

    if len(closes) < 15:
        raise ValueError(f"Not enough data for {symbol} to compute metrics.")

    series = pd.Series(closes)
    rets = series.pct_change().dropna()

    volatility = float(rets.std())

    # Simple linear regression: index vs price to estimate trend direction.
    x = np.arange(len(series))
    slope, intercept = np.polyfit(x, series.values, 1)

    return {
        "volatility": volatility,
        "trend_slope": float(slope),
    }


def _score_stock_for_preferences(
    pref: RecommendationRequest, metrics: Dict[str, float], risk_level: RiskLevel
) -> float:
    """
    Score a stock relative to user preferences. This is intentionally simple and
    transparent rather than "smart".
    """
    score = 0.0

    vol = metrics["volatility"]
    slope = metrics["trend_slope"]

    # Risk preference vs observed risk level
    if pref.risk == UserRiskPreference.low:
        if risk_level == RiskLevel.low:
            score += 3
        elif risk_level == RiskLevel.medium:
            score += 1
    elif pref.risk == UserRiskPreference.medium:
        if risk_level == RiskLevel.medium:
            score += 3
        else:
            score += 1
    else:  # high risk preference
        if risk_level == RiskLevel.high:
            score += 3
        elif risk_level == RiskLevel.medium:
            score += 2

    # Trend preference based on horizon
    if pref.horizon == Horizon.short_term:
        if slope > 0:
            score += 2
        else:
            score -= 1
    else:  # long-term
        # Long-term: slightly reward positive slope, but not as strongly
        if slope > 0:
            score += 1.5

    # Light penalty for very high volatility for low/medium risk preferences
    if pref.risk in {UserRiskPreference.low, UserRiskPreference.medium} and vol > 0.03:
        score -= 1

    return float(score)


def get_recommendations(pref: RecommendationRequest) -> RecommendationsResponse:
    """
    Generate a short list of educational stock suggestions based on the user's
    risk and time-horizon preferences.
    """
    recs: List[StockRecommendation] = []

    for stock in UNIVERSE:
        try:
            metrics = _volatility_and_trend(stock.symbol)
            risk_profile = compute_risk_profile(stock.symbol)
        except Exception:
            # If data for a specific symbol cannot be loaded, skip it gracefully.
            continue

        score = _score_stock_for_preferences(pref, metrics, risk_profile.risk_level)

        reasons: List[str] = []

        # Reasoning based on risk alignment
        reasons.append(
            f"Observed risk level for {stock.symbol} is {risk_profile.risk_level.value}, "
            f"while you indicated a {pref.risk.value.lower()} risk preference."
        )

        # Reasoning based on volatility
        reasons.append(
            f"Estimated daily volatility has been around {metrics['volatility']:.2%}, "
            "which is one way to gauge how much the price tends to move around."
        )

        # Reasoning based on trend
        if metrics["trend_slope"] > 0:
            trend_text = "has gently trended upward over the selected period."
        elif metrics["trend_slope"] < 0:
            trend_text = "has gently trended downward over the selected period."
        else:
            trend_text = "has been relatively flat over the selected period."
        reasons.append(f"Based on recent prices, the overall trend {trend_text}")

        metrics_used = {
            "volatility": metrics["volatility"],
            "trend_slope": metrics["trend_slope"],
            "period": risk_profile.period_used,
            "recent_return": risk_profile.recent_return,
        }

        data_used = (
            f"Used recent daily closing prices for {stock.symbol} over period '{risk_profile.period_used}' "
            "to estimate volatility, recent returns, and a simple trend line."
        )

        recs.append(
            StockRecommendation(
                symbol=stock.symbol,
                name=stock.name,
                risk_level=risk_profile.risk_level,
                score=score,
                reasons=reasons,
                metrics_used=metrics_used,
                data_used=data_used,
            )
        )

    # Sort by score (descending) and keep a small top slice.
    recs_sorted = sorted(recs, key=lambda r: r.score, reverse=True)[:5]

    return RecommendationsResponse(preferences=pref, recommendations=recs_sorted)

