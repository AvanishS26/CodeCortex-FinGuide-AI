import React from "react";

function riskClass(level) {
  if (!level) return "";
  const v = level.toLowerCase();
  if (v === "low") return "low";
  if (v === "high") return "high";
  return "medium";
}

export function RiskPanel({ risk, onGoToSearch }) {
  if (!risk) {
    return (
      <div className="empty-state">
        <p className="empty-state-title">No data yet</p>
        <p className="empty-state-text">
          Load a stock in the <strong>Look up stock</strong> tab to see a simple risk snapshot (volatility and return) here.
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
      <p className="info-text small">Simple view of recent price movement and a risk level based on volatility.</p>
      <div className="metrics-row" style={{ marginTop: "0.75rem" }}>
        <div className="metric">
          <div className="metric-label">Risk level</div>
          <div className="metric-value">
            <span className={`metric-chip ${riskClass(risk.risk_level)}`}>{risk.risk_level}</span>
          </div>
        </div>
        <div className="metric">
          <div className="metric-label">Daily volatility</div>
          <div className="metric-value">{(risk.volatility * 100).toFixed(2)}%</div>
        </div>
        <div className="metric">
          <div className="metric-label">Period return</div>
          <div className="metric-value">{(risk.recent_return * 100).toFixed(2)}%</div>
        </div>
      </div>
      <p className="info-text small" style={{ marginTop: "0.75rem" }}>
        {risk.explanation}
      </p>
      <p className="info-text small" style={{ marginTop: "0.35rem" }}>
        Use this as a starting point to ask questions, not as advice.
      </p>
    </>
  );
}

