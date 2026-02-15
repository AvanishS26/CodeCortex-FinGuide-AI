from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from services.data_fetcher import fetch_price_history
from services.forecast import generate_forecast
from services.analysis import compute_risk_profile
from services.recommendation import get_recommendations
from services.education import get_education_content
from models.schemas import (
    StockHistoryResponse,
    ForecastResponse,
    RiskResponse,
    RecommendationRequest,
    RecommendationsResponse,
    EducationContext,
    EducationResponse,
    TrendForecastResponse,
)

try:
    from services.trend_forecast_service import get_trend_forecast
    _TREND_FORECAST_AVAILABLE = True
except ModuleNotFoundError:
    get_trend_forecast = None
    _TREND_FORECAST_AVAILABLE = False

app = FastAPI(
    title="FinGuide AI API",
    description=(
        "FinGuide AI is an educational decision-support tool for exploring stock trends, "
        "risk, and basic portfolio concepts. It does NOT execute trades and does NOT provide "
        "financial advice or guaranteed predictions."
    ),
    version="0.1.0",
)

# Allow local frontends (Vite default ports, etc.)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health_check():
    return {"status": "ok", "message": "FinGuide AI backend running (educational use only)."}


@app.get("/api/stock/{symbol}", response_model=StockHistoryResponse)
def get_stock_history(symbol: str, period: str = "1mo"):
    """
    Fetch historical daily prices for a stock symbol using yfinance.
    """
    try:
        history = fetch_price_history(symbol=symbol, period=period)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception:
        raise HTTPException(
            status_code=500,
            detail="Unable to fetch stock data right now. Please try again later.",
        )
    return history


@app.get("/api/forecast/{symbol}", response_model=ForecastResponse)
def forecast_symbol(symbol: str, period: str = "3mo", horizon_days: int = 7):
    """
    Generate a simple educational trend forecast for the given symbol.
    """
    try:
        forecast = generate_forecast(symbol=symbol, period=period, horizon_days=horizon_days)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception:
        raise HTTPException(
            status_code=500,
            detail="Unable to generate forecast right now. Please try again later.",
        )
    return forecast


@app.get("/api/trend-forecast/{symbol}", response_model=TrendForecastResponse)
def trend_forecast_symbol(symbol: str, period: str = "5y", horizon_days: int = 30):
    """
    Run the Prophet-based trend forecaster for the given symbol.
    Uses longer history (1y, 2y, or 5y) and returns forecast with insights.
    """
    if not _TREND_FORECAST_AVAILABLE:
        raise HTTPException(
            status_code=503,
            detail="Trend forecast is unavailable: install prophet, e.g. pip install prophet",
        )
    try:
        result = get_trend_forecast(symbol=symbol, period=period, horizon_days=horizon_days)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception:
        raise HTTPException(
            status_code=500,
            detail="Unable to run trend forecast right now. Please try again later.",
        )
    return result


@app.get("/api/risk/{symbol}", response_model=RiskResponse)
def risk_analysis(symbol: str, period: str = "3mo"):
    """
    Compute simple volatility-based risk metrics for the given symbol.
    """
    try:
        risk = compute_risk_profile(symbol=symbol, period=period)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception:
        raise HTTPException(
            status_code=500,
            detail="Unable to compute risk right now. Please try again later.",
        )
    return risk


@app.post("/api/recommendations", response_model=RecommendationsResponse)
def recommendations(req: RecommendationRequest):
    """
    Return a small set of educational stock suggestions based on user preferences.
    """
    try:
        recs = get_recommendations(req)
    except Exception:
        raise HTTPException(
            status_code=500,
            detail="Unable to generate recommendations right now. Please try again later.",
        )
    return recs


@app.get("/api/education", response_model=EducationResponse)
def education(context: EducationContext | None = None):
    """
    Return short educational explanations for key finance concepts.
    """
    content = get_education_content(context)
    return content


if __name__ == "__main__":
    # For local debugging only; in production use `uvicorn main:app`.
    import uvicorn

    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)

