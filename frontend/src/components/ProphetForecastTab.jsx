import React, { useState } from "react";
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
  }));
  const forecastPoints = (forecast || []).map((f) => ({
    date: f.date,
    history: null,
    forecast: f.value,
    lower: f.lower ?? null,
    upper: f.upper ?? null,
  }));
  return [...historyPoints, ...forecastPoints];
}

export function ProphetForecastTab() {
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
    <div className="prophet-tab">
      <div className="section-body">
        <p className="info-text intro-text">
          Uses 1–5 years of history to show a trend and confidence band. First run may take a few seconds.
        </p>
        <div className="input-row prophet-input-row">
          <div className="field-group-inline">
            <label htmlFor="prophet-symbol" className="field-label">Symbol</label>
            <input
              id="prophet-symbol"
              type="text"
              value={symbol}
              onChange={(e) => setSymbol(e.target.value.toUpperCase())}
              placeholder="e.g. AAPL"
              aria-label="Stock symbol"
            />
          </div>
          <div className="field-group-inline">
            <label htmlFor="prophet-period" className="field-label">History</label>
            <select id="prophet-period" value={period} onChange={(e) => setPeriod(e.target.value)} aria-label="History period">
              {PERIOD_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>
          <div className="field-group-inline">
            <label htmlFor="prophet-horizon" className="field-label">Forecast length</label>
            <select id="prophet-horizon" value={horizonDays} onChange={(e) => setHorizonDays(Number(e.target.value))} aria-label="Forecast horizon">
              {HORIZON_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>
          <button type="button" onClick={handleRun} disabled={loading} className="align-self-end">
            {loading ? "Running…" : "Run forecast"}
          </button>
        </div>
        {error && <div className="error" role="alert">{error}</div>}
      </div>

      {data && (
        <>
          <div className="section-body" style={{ marginTop: "1.5rem", borderTop: "1px solid #f0f0f0", paddingTop: "1.5rem" }}>
            <div className="card-header">
              <span className="card-title">History & forecast</span>
              <span className="badge">{data.symbol} · {data.period_used} · {data.horizon_days} days</span>
            </div>
            <p className="info-text small">
              Blue: historical close. Green: Prophet forecast. Faint lines: confidence interval.
            </p>
            <div className="chart-container">
              <ResponsiveContainer>
                <ComposedChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="date" tick={{ fontSize: 10, fill: "#64748b" }} />
                  <YAxis tick={{ fontSize: 10, fill: "#64748b" }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: "#fff", border: "1px solid #e2e8f0", fontSize: 11, borderRadius: "0.5rem", boxShadow: "0 4px 12px rgba(0,0,0,0.08)" }}
                    labelStyle={{ color: "#334155" }}
                  />
                  <Legend />
                  <Line type="monotone" dataKey="history" name="History" stroke="#6366f1" dot={false} strokeWidth={1.8} />
                  <Line type="monotone" dataKey="forecast" name="Forecast" stroke="#10b981" strokeDasharray="5 4" dot={false} strokeWidth={1.6} />
                  <Line type="monotone" dataKey="upper" name="Upper bound" stroke="#10b981" strokeOpacity={0.5} strokeDasharray="2 2" dot={false} strokeWidth={1} />
                  <Line type="monotone" dataKey="lower" name="Lower bound" stroke="#10b981" strokeOpacity={0.5} strokeDasharray="2 2" dot={false} strokeWidth={1} />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="section-body" style={{ marginTop: "1rem" }}>
            <div className="card-header">
              <span className="card-title">Insights</span>
              <span className="badge">Model output</span>
            </div>
            <pre className="insights-block">{data.insights}</pre>
            <p className="info-text small" style={{ marginTop: "0.5rem" }}>{data.disclaimer}</p>
          </div>
        </>
      )}

      {!data && !loading && (
        <div className="section-body" style={{ marginTop: "1rem" }}>
          <p className="empty-state-text">
            Choose a symbol and options above, then click <strong>Run forecast</strong>. Results and a chart will appear here.
          </p>
        </div>
      )}
    </div>
  );
}
