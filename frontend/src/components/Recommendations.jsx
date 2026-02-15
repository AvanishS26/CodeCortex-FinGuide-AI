import React, { useState } from "react";
import { fetchRecommendations } from "../api.js";

export function Recommendations() {
  const [risk, setRisk] = useState("Medium");
  const [horizon, setHorizon] = useState("Short-term");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [data, setData] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetchRecommendations({ risk, horizon });
      setData(res);
    } catch (err) {
      console.error(err);
      setError(err.message || "Could not load suggestions right now.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <p className="info-text intro-text">
        Pick your risk preference and time horizon. We’ll show example stocks that match, with short explanations. For learning only.
      </p>
      <form onSubmit={handleSubmit} className="suggestions-form">
        <div className="input-row suggestions-row">
          <div className="field-group-inline">
            <label htmlFor="rec-risk" className="field-label">Risk</label>
            <select id="rec-risk" value={risk} onChange={(e) => setRisk(e.target.value)} aria-label="Risk preference">
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>
          <div className="field-group-inline">
            <label htmlFor="rec-horizon" className="field-label">Horizon</label>
            <select id="rec-horizon" value={horizon} onChange={(e) => setHorizon(e.target.value)} aria-label="Time horizon">
              <option value="Short-term">Short-term</option>
              <option value="Long-term">Long-term</option>
            </select>
          </div>
          <button type="submit" disabled={loading} className="btn-green align-self-end">
            {loading ? "Loading…" : "Get suggestions"}
          </button>
        </div>
      </form>
      {error && <div className="error" role="alert">{error}</div>}
      {data && (
        <>
          <p className="info-text small" style={{ marginBottom: "0.5rem" }}>
            Examples from a small set of stocks. Not recommendations to buy or sell.
          </p>
          <div className="recommendation-list">
            {data.recommendations.map((rec) => (
              <div key={rec.symbol} className="recommendation-card">
                <div className="recommendation-header">
                  <div>
                    <div className="recommendation-symbol">{rec.symbol}</div>
                    <div className="recommendation-name">{rec.name}</div>
                  </div>
                  <span className={`metric-chip ${rec.risk_level.toLowerCase()}`}>{rec.risk_level}</span>
                </div>
                <ul className="reason-list">
                  {rec.reasons.map((r, idx) => (
                    <li key={idx}>{r}</li>
                  ))}
                </ul>
                <p className="info-text small">
                  <strong>Data used:</strong> {rec.data_used}
                </p>
              </div>
            ))}
          </div>
        </>
      )}
    </>
  );
}

