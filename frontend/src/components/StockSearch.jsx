import React, { useState } from "react";
import { fetchStockHistory, fetchForecast, fetchRisk } from "../api.js";

const COMMON_SYMBOLS = ["AAPL", "MSFT", "TSLA", "JPM", "JNJ", "WMT"];

export function StockSearch({
  selectedSymbol,
  setSelectedSymbol,
  setStockHistory,
  setForecast,
  setRisk,
  setError,
  setLoading,
}) {
  const [period, setPeriod] = useState("1mo");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedSymbol) return;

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
      setError(err.message || "Something went wrong while talking to the backend.");
      setStockHistory(null);
      setForecast(null);
      setRisk(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <p className="info-text">
        Type a stock symbol (for example AAPL, MSFT, TSLA) and we will fetch recent prices, an educational trend
        forecast, and a simple risk summary.
      </p>
      <div className="input-row" style={{ marginTop: "0.4rem" }}>
        <input
          type="text"
          value={selectedSymbol}
          onChange={(e) => setSelectedSymbol(e.target.value.toUpperCase())}
          placeholder="Enter symbol, e.g. AAPL"
        />
        <select value={period} onChange={(e) => setPeriod(e.target.value)}>
          <option value="1mo">Last 1 month</option>
          <option value="3mo">Last 3 months</option>
          <option value="6mo">Last 6 months</option>
          <option value="1y">Last 1 year</option>
        </select>
        <button type="submit">Load</button>
      </div>
      <div className="pill-row">
        {COMMON_SYMBOLS.map((s) => (
          <button
            type="button"
            key={s}
            className="pill"
            onClick={() => {
              setSelectedSymbol(s);
              setError("");
            }}
            style={{
              background: selectedSymbol === s ? "rgba(37,99,235,0.25)" : "transparent",
              borderColor: selectedSymbol === s ? "rgba(96,165,250,0.8)" : undefined,
            }}
          >
            {s}
          </button>
        ))}
      </div>
    </form>
  );
}

