import React from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
} from "recharts";

function formatHistoryAndForecast(stockHistory, forecast) {
  if (!stockHistory || !forecast) return [];
  const historyPoints = stockHistory.points || [];
  const forecastPoints = forecast.forecast || [];

  const combined = [
    ...historyPoints.map((p) => ({
      date: p.date,
      history: p.close,
      forecast: null,
      type: "history",
    })),
    ...forecastPoints.map((f) => ({
      date: f.date,
      history: null,
      forecast: f.value,
      type: "forecast",
    })),
  ];

  return combined;
}

export function ForecastChart({ stockHistory, forecast, symbol, onGoToSearch }) {
  const data = formatHistoryAndForecast(stockHistory, forecast);

  if (!stockHistory || !forecast) {
    return (
      <div className="empty-state">
        <p className="empty-state-title">No data yet</p>
        <p className="empty-state-text">
          Load a stock in the <strong>Look up stock</strong> tab first. Then you’ll see price history and a short-term trend line here.
        </p>
        {onGoToSearch && (
          <button type="button" className="btn-secondary" onClick={onGoToSearch}>
            Go to Look up stock
          </button>
        )}
      </div>
    );
  }

  return (
    <>
      <p className="info-text small chart-intro">
        Solid line = past closing prices. Dotted line = educational trend projection (not a prediction).
      </p>
      <div className="chart-container">
        <ResponsiveContainer>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="date" tick={{ fontSize: 10, fill: "#64748b" }} />
            <YAxis tick={{ fontSize: 10, fill: "#64748b" }} />
            <Tooltip
              contentStyle={{ backgroundColor: "#fff", border: "1px solid #e2e8f0", fontSize: 11, borderRadius: "0.5rem", boxShadow: "0 4px 12px rgba(0,0,0,0.08)" }}
              labelStyle={{ color: "#334155" }}
            />
            <Legend />
            <Line type="monotone" dataKey="history" name="History" stroke="#6366f1" dot={false} strokeWidth={1.8} />
            <Line
              type="monotone"
              dataKey="forecast"
              name="Trend Forecast"
              stroke="#10b981"
              strokeDasharray="5 4"
              dot={false}
              strokeWidth={1.6}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <p className="info-text small">
        Source: recent daily data for <strong>{symbol}</strong>. Forecast horizon:{" "}
        {forecast?.horizon_days ?? 0} days, using an ARIMA-style model.
      </p>
      <p className="info-text small" style={{ marginTop: "0.25rem" }}>
        {forecast?.explanation}
      </p>
    </>
  );
}

