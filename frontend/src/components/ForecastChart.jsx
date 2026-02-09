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

export function ForecastChart({ stockHistory, forecast, symbol }) {
  const data = formatHistoryAndForecast(stockHistory, forecast);

  if (!stockHistory || !forecast) {
    return <p className="info-text small">Run a search to see the price history and an educational trend overlay.</p>;
  }

  return (
    <>
      <p className="info-text small">
        The blue line shows recent closing prices. The green dotted line extends a simple time-series model into the
        next few days. This is an educational illustration only, not a prediction or guarantee.
      </p>
      <div className="chart-container">
        <ResponsiveContainer>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
            <XAxis dataKey="date" tick={{ fontSize: 10 }} />
            <YAxis tick={{ fontSize: 10 }} />
            <Tooltip
              contentStyle={{ backgroundColor: "#020617", border: "1px solid #4b5563", fontSize: 11 }}
              labelStyle={{ color: "#e5e7eb" }}
            />
            <Legend />
            <Line type="monotone" dataKey="history" name="History" stroke="#60a5fa" dot={false} strokeWidth={1.8} />
            <Line
              type="monotone"
              dataKey="forecast"
              name="Trend Forecast"
              stroke="#22c55e"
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

