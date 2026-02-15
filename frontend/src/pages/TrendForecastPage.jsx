import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ResponsiveContainer,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  ComposedChart,
} from "recharts";
import { fetchTrendForecast } from "../api";

const PERIOD_OPTIONS = [
  { value: "1y", label: "1 year" },
  { value: "2y", label: "2 years" },
  { value: "5y", label: "5 years" },
];

const HORIZON_OPTIONS = [
  { value: 7, label: "7 days" },
  { value: 14, label: "14 days" },
  { value: 30, label: "30 days" },
  { value: 60, label: "60 days" },
];

function formatTrendChartData(history, forecast) {
  if (!history?.length && !forecast?.length) return [];
  const historyPoints = (history || []).map((p) => ({
    date: p.date,
    history: p.close,
    forecast: null,
    lower: null,
    upper: null,
    type: "history",
  }));
  const forecastPoints = (forecast || []).map((f) => ({
    date: f.date,
    history: null,
    forecast: f.value,
    lower: f.lower ?? null,
    upper: f.upper ?? null,
    type: "forecast",
  }));
  return [...historyPoints, ...forecastPoints];
}

export function TrendForecastPage() {
  const [symbol, setSymbol] = useState("AAPL");
  const [period, setPeriod] = useState("5y");
  const [horizonDays, setHorizonDays] = useState(30);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleRun() {
    setError("");
    setLoading(true);
    setData(null);
    try {
      const result = await fetchTrendForecast(symbol, period, horizonDays);
      setData(result);
    } catch (e) {
      setError(e.message || "Failed to run trend forecast.");
    } finally {
      setLoading(false);
    }
  }

  const chartData = data ? formatTrendChartData(data.history, data.forecast) : [];

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="nav-row">
          <h1 className="app-title">Trend Forecast (Prophet)</h1>
          <Link to="/" className="nav-link">
            ← Dashboard
          </Link>
        </div>
        <p className="app-subtitle">
          Run the Prophet-based trend forecaster on historical data. Uses longer history (1y–5y) for trend and seasonality.
        </p>
        <p className="disclaimer">
          Educational use only. Not financial advice or trading signals.
        </p>
      </header>

      <div className="card">
        <div className="card-header">
          <span className="card-title">Parameters</span>
          <span className="badge">Prophet · Trend</span>
        </div>
        <div className="section-body">
          <div className="input-row">
            <input
              type="text"
              value={symbol}
              onChange={(e) => setSymbol(e.target.value.toUpperCase())}
              placeholder="Symbol (e.g. AAPL)"
              aria-label="Stock symbol"
            />
            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              aria-label="History period"
            >
              {PERIOD_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
            <select
              value={horizonDays}
              onChange={(e) => setHorizonDays(Number(e.target.value))}
              aria-label="Forecast horizon"
            >
              {HORIZON_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
            <button type="button" onClick={handleRun} disabled={loading}>
              {loading ? "Running…" : "Run forecast"}
            </button>
          </div>
          {error && <div className="error">{error}</div>}
        </div>
      </div>

      {data && (
        <>
          <div className="card">
            <div className="card-header">
              <span className="card-title">History & forecast</span>
              <span className="badge">{data.symbol} · {data.period_used} · {data.horizon_days} days</span>
            </div>
            <div className="section-body">
              <p className="info-text small">
                Blue: historical close. Green: Prophet forecast. Faint lines: confidence interval.
              </p>
              <div className="chart-container">
                <ResponsiveContainer>
                  <ComposedChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                    <XAxis dataKey="date" tick={{ fontSize: 10 }} />
                    <YAxis tick={{ fontSize: 10 }} />
                    <Tooltip
                      contentStyle={{ backgroundColor: "#020617", border: "1px solid #4b5563", fontSize: 11 }}
                      labelStyle={{ color: "#e5e7eb" }}
                    />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="history"
                      name="History"
                      stroke="#60a5fa"
                      dot={false}
                      strokeWidth={1.8}
                    />
                    <Line
                      type="monotone"
                      dataKey="forecast"
                      name="Forecast"
                      stroke="#22c55e"
                      strokeDasharray="5 4"
                      dot={false}
                      strokeWidth={1.6}
                    />
                    <Line
                      type="monotone"
                      dataKey="upper"
                      name="Upper bound"
                      stroke="#22c55e"
                      strokeOpacity={0.5}
                      strokeDasharray="2 2"
                      dot={false}
                      strokeWidth={1}
                    />
                    <Line
                      type="monotone"
                      dataKey="lower"
                      name="Lower bound"
                      stroke="#22c55e"
                      strokeOpacity={0.5}
                      strokeDasharray="2 2"
                      dot={false}
                      strokeWidth={1}
                    />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <span className="card-title">Insights</span>
              <span className="badge">Model output</span>
            </div>
            <div className="section-body">
              <pre className="insights-block">{data.insights}</pre>
              <p className="info-text small" style={{ marginTop: "0.5rem" }}>
                {data.disclaimer}
              </p>
            </div>
          </div>
        </>
      )}

      {!data && !loading && (
        <div className="card">
          <div className="section-body">
            <p className="info-text">
              Enter a symbol, choose history period and forecast horizon, then click &quot;Run forecast&quot;.
              The first run may take a few seconds while the model fits.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
