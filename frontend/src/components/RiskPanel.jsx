import React from "react";

function riskClass(level) {
  if (!level) return "";
  const v = level.toLowerCase();
  if (v === "low") return "low";
  if (v === "high") return "high";
  return "medium";
}

export function RiskPanel({ risk }) {
  if (!risk) {
    return (
      <p className="info-text small">
        After you load a symbol, you&apos;ll see a simple volatility-based risk snapshot here, along with an explanation
        in plain language.
      </p>
    );
  }

  return (
    <>
      <p className="info-text small">
        This panel summarizes how much the price has tended to move around recently, and how that translates into a very
        simple risk label.
      </p>
      <div className="metrics-row">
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
      <p className="info-text small" style={{ marginTop: "0.45rem" }}>
        {risk.explanation}
      </p>
      <p className="info-text small" style={{ marginTop: "0.25rem" }}>
        <strong>How to read this:</strong> volatility is one way to think about risk, but not the only one. Use these
        numbers as a starting point for questions, not as instructions.
      </p>
    </>
  );
}

