from datetime import date, datetime
from enum import Enum
from typing import List, Optional, Literal

from pydantic import BaseModel, Field


class PricePoint(BaseModel):
    date: date
    close: float


class StockHistoryResponse(BaseModel):
    symbol: str
    period: str
    points: List[PricePoint]
    disclaimer: str = Field(
        default="Historical data is provided for educational purposes only and "
        "does not guarantee future performance."
    )


class ForecastPoint(BaseModel):
    date: date
    value: float


class ForecastResponse(BaseModel):
    symbol: str
    period_used: str
    horizon_days: int
    history: List[PricePoint]
    forecast: List[ForecastPoint]
    explanation: str
    data_used: str
    metrics_considered: List[str]
    disclaimer: str = Field(
        default="Trend forecasts are simplified, educational estimates only and "
        "should not be used as trading signals or financial advice."
    )


class TrendForecastPoint(BaseModel):
    """Single point in trend forecast with optional confidence band."""
    date: date
    value: float
    lower: Optional[float] = None
    upper: Optional[float] = None


class TrendForecastResponse(BaseModel):
    """Response from the Prophet-based trend forecaster model."""
    symbol: str
    period_used: str
    horizon_days: int
    history: List[PricePoint]
    forecast: List[TrendForecastPoint]
    insights: str
    disclaimer: str = Field(
        default="Trend forecasts from this model are for educational exploration only "
        "and are not financial advice or trading signals."
    )


class RiskLevel(str, Enum):
    low = "Low"
    medium = "Medium"
    high = "High"


class RiskResponse(BaseModel):
    symbol: str
    period_used: str
    volatility: float
    recent_return: float
    risk_level: RiskLevel
    explanation: str
    data_used: str
    metrics_considered: List[str]
    disclaimer: str = Field(
        default="Risk scores are simplified indicators for educational use only "
        "and do not represent personalized investment advice."
    )


class UserRiskPreference(str, Enum):
    low = "Low"
    medium = "Medium"
    high = "High"


class Horizon(str, Enum):
    short_term = "Short-term"
    long_term = "Long-term"


class RecommendationRequest(BaseModel):
    risk: UserRiskPreference
    horizon: Horizon


class StockRecommendation(BaseModel):
    symbol: str
    name: str
    risk_level: RiskLevel
    score: float
    reasons: List[str]
    metrics_used: dict
    data_used: str


class RecommendationsResponse(BaseModel):
    preferences: RecommendationRequest
    recommendations: List[StockRecommendation]
    disclaimer: str = Field(
        default="Stock suggestions are generated from a small, predefined universe "
        "for educational exploration only and are not recommendations to buy or sell."
    )


class EducationContext(str, Enum):
    volatility = "volatility"
    trend = "trend"
    risk = "risk"
    diversification = "diversification"


class EducationTopic(BaseModel):
    id: str
    title: str
    summary: str
    bullets: List[str]


class EducationResponse(BaseModel):
    context: Optional[EducationContext]
    topics: List[EducationTopic]
    generated_at: datetime = Field(default_factory=datetime.utcnow)
    disclaimer: str = Field(
        default="Educational content is simplified and does not replace professional "
        "financial advice."
    )

