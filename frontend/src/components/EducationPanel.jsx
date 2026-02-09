import React, { useEffect, useState } from "react";
import { fetchEducation } from "../api.js";

const CONTEXTS = [
  { id: "volatility", label: "Volatility" },
  { id: "risk", label: "Risk" },
  { id: "trend", label: "Trends & forecasts" },
  { id: "diversification", label: "Diversification" },
];

export function EducationPanel() {
  const [context, setContext] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [data, setData] = useState(null);

  useEffect(() => {
    // Load a mixed set of topics initially
    loadEducation("");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadEducation = async (ctx) => {
    setLoading(true);
    setError("");
    try {
      const res = await fetchEducation(ctx || undefined);
      setData(res);
    } catch (err) {
      console.error(err);
      setError(err.message || "Could not load educational content.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <p className="info-text small">
        Use this panel to pause and explore concepts like volatility, risk, trends, and diversification. The goal is to
        understand <em>why</em> metrics matter, not just to see numbers.
      </p>
      <div className="pill-row">
        <button
          type="button"
          className="pill"
          onClick={() => {
            setContext("");
            loadEducation("");
          }}
          style={{
            background: context === "" ? "rgba(37,99,235,0.25)" : "transparent",
          }}
        >
          Overview
        </button>
        {CONTEXTS.map((c) => (
          <button
            key={c.id}
            type="button"
            className="pill"
            onClick={() => {
              setContext(c.id);
              loadEducation(c.id);
            }}
            style={{
              background: context === c.id ? "rgba(37,99,235,0.25)" : "transparent",
            }}
          >
            {c.label}
          </button>
        ))}
      </div>
      {loading && <div className="status-text">Loading educational content…</div>}
      {error && <div className="error">{error}</div>}
      {data && (
        <div className="education-topics">
          {data.topics.map((t) => (
            <div key={t.id} className="education-topic">
              <div className="education-topic-title">{t.title}</div>
              <div className="info-text small">{t.summary}</div>
              <ul>
                {t.bullets.map((b, idx) => (
                  <li key={idx}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
      <p className="info-text small" style={{ marginTop: "0.4rem" }}>
        Content is simplified and designed for learning. It does not account for your personal situation and is not
        financial advice.
      </p>
    </>
  );
}

