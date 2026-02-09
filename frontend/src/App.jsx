import React, { useState } from "react";
import { StockSearch } from "./components/StockSearch.jsx";
import { ForecastChart } from "./components/ForecastChart.jsx";
import { RiskPanel } from "./components/RiskPanel.jsx";
import { Recommendations } from "./components/Recommendations.jsx";
import { EducationPanel } from "./components/EducationPanel.jsx";

function App() {
  const [selectedSymbol, setSelectedSymbol] = useState("AAPL");
  const [stockHistory, setStockHistory] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [risk, setRisk] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1 className="app-title">FinGuide AI</h1>
        <p className="app-subtitle">
          An AI-assisted, educational workspace for exploring stock trends, risk, and financial literacy.
        </p>
        <p className="disclaimer">
          Educational decision-support only. No trading, no guarantees, and not financial advice.
        </p>
      </header>

      <div className="grid-layout">
        <div className="column">
          <div className="card">
            <div className="card-header">
              <span className="card-title">1. Search</span>
              <span className="badge">Data · Price History</span>
            </div>
            <div className="section-body">
              <StockSearch
                selectedSymbol={selectedSymbol}
                setSelectedSymbol={setSelectedSymbol}
                setStockHistory={setStockHistory}
                setForecast={setForecast}
                setRisk={setRisk}
                setError={setError}
                setLoading={setLoading}
              />
              {error && <div className="error">{error}</div>}
              {loading && <div className="status-text">Loading data from the backend…</div>}
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <span className="card-title">2. Trend Forecast (Educational)</span>
              <span className="badge">Model · ARIMA-style</span>
            </div>
            <div className="section-body">
              <ForecastChart stockHistory={stockHistory} forecast={forecast} symbol={selectedSymbol} />
            </div>
          </div>
        </div>

        <div className="column">
          <div className="card">
            <div className="card-header">
              <span className="card-title">3. Risk Analysis</span>
              <span className="badge">Volatility · Returns</span>
            </div>
            <div className="section-body">
              <RiskPanel risk={risk} />
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <span className="card-title">4. Suggestions</span>
              <span className="badge">Human-in-the-loop</span>
            </div>
            <div className="section-body">
              <Recommendations />
            </div>
          </div>
        </div>
      </div>

      <div style={{ height: "1rem" }} />

      <div className="card">
        <div className="card-header">
          <span className="card-title">5. Learn</span>
          <span className="badge">Financial literacy</span>
        </div>
        <div className="section-body">
          <EducationPanel />
        </div>
      </div>
    </div>
  );
}

export default App;

