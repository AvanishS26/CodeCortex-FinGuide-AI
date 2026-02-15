import React, { useState } from "react";
import { fetchStockHistory, fetchForecast, fetchRisk } from "../api.js";

const COMMON_SYMBOLS = ["AAPL", "MSFT", "TSLA", "GOOGL", "AMZN", "NVDA"];
const PERIOD_SEGMENTS = [
  { value: "1mo", label: "1M" },
  { value: "3mo", label: "3M" },
  { value: "1y", label: "1Y" },
];

export function StockSearch({
  selectedSymbol,
  setSelectedSymbol,
  setStockHistory,
  setForecast,
  setRisk,
  setError,
  setLoading,
  loading = false,
  hasData = false,
  symbol = "",
}) {
  const [period, setPeriod] = useState("1mo");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedSymbol?.trim()) return;

    setError("");
    setLoading(true);

    try {
      const [historyRes, forecastRes, riskRes] = await Promise.all([
        fetchStockHistory(selectedSymbol, period),
        fetchForecast(selectedSymbol, "3mo", 7),
        fetchRisk(selectedSymbol, "3mo"),
      ]);

      setStockHistory(historyRes);
      setForecast(forecastRes);
      setRisk(riskRes);
    } catch (err) {
      console.error(err);
      setError(err.message || "Something went wrong. Check the symbol and try again.");
      setStockHistory(null);
      setForecast(null);
      setRisk(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="search-form">
      <p className="info-text intro-text">
        Enter a stock ticker (e.g. AAPL, MSFT). We’ll load recent prices, a short-term forecast, and a risk snapshot for the other tabs.
      </p>

      <div className="field-group">
        <label htmlFor="symbol-input" className="field-label">Stock Symbol</label>
        <div className="search-input-row">
          <input
            id="symbol-input"
            type="text"
            value={selectedSymbol}
            onChange={(e) => setSelectedSymbol(e.target.value.toUpperCase())}
            placeholder="e.g. AAPL"
            aria-describedby="symbol-hint"
            autoComplete="off"
            maxLength={10}
            className="search-symbol-input"
          />
          <div className="segment-group" role="group" aria-label="Period">
            <span className="field-label segment-label">Period</span>
            <div className="segment-buttons">
              {PERIOD_SEGMENTS.map(({ value, label }) => (
                <button
                  key={value}
                  type="button"
                  className={`segment-btn ${period === value ? "segment-btn--active" : ""}`}
                  onClick={() => setPeriod(value)}
                  aria-pressed={period === value}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <button type="submit" className="btn-load-data" disabled={loading || !selectedSymbol?.trim()}>
            {loading ? "Loading…" : "Load Data"}
          </button>
        </div>
        <span id="symbol-hint" className="field-hint">Use 1–5 letter ticker symbols</span>
      </div>

      <div className="quick-pick">
        <span className="quick-pick-label">Popular stocks</span>
        <div className="pill-row">
          {COMMON_SYMBOLS.map((s) => (
            <button
              type="button"
              key={s}
              className={`pill ${selectedSymbol === s ? "pill-selected" : ""}`}
              onClick={() => {
                setSelectedSymbol(s);
                setError("");
              }}
              aria-pressed={selectedSymbol === s}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {hasData && symbol && !loading && (
        <p className="success-message" role="status">
          ✓ Loaded <strong>{symbol}</strong>. Open <strong>Short-term forecast</strong> or <strong>Risk snapshot</strong> to see results.
        </p>
      )}
    </form>
  );
}
