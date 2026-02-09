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
      <p className="info-text small">
        Tell the system how you feel about risk and whether you&apos;re thinking more short-term or long-term. You&apos;ll
        get a small set of example stocks and, more importantly, explanations of how the logic is thinking.
      </p>
      <form onSubmit={handleSubmit} style={{ marginTop: "0.4rem" }}>
        <div className="input-row">
          <select value={risk} onChange={(e) => setRisk(e.target.value)}>
            <option value="Low">Low risk</option>
            <option value="Medium">Medium risk</option>
            <option value="High">High risk</option>
          </select>
          <select value={horizon} onChange={(e) => setHorizon(e.target.value)}>
            <option value="Short-term">Short-term horizon</option>
            <option value="Long-term">Long-term horizon</option>
          </select>
          <button type="submit" disabled={loading}>
            {loading ? "Scoring..." : "Get examples"}
          </button>
        </div>
      </form>
      {error && <div className="error">{error}</div>}
      {data && (
        <>
          <p className="status-text">
            Suggestions are drawn from a small, fixed universe (e.g. AAPL, MSFT, TSLA, JPM, JNJ, WMT) and scored using
            simple rules. They are not recommendations to buy or sell anything.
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

