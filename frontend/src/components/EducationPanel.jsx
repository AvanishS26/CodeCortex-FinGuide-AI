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
      <p className="info-text intro-text">
        Learn why metrics like volatility and risk matter. Pick a topic below to read short, plain-language explanations.
      </p>
      <p className="field-label" style={{ marginTop: "0.75rem", marginBottom: "0.35rem" }}>Choose a topic</p>
      <div className="pill-row">
        <button
          type="button"
          className={`pill ${context === "" ? "pill-selected" : ""}`}
          onClick={() => {
            setContext("");
            loadEducation("");
          }}
          aria-pressed={context === ""}
        >
          Overview
        </button>
        {CONTEXTS.map((c) => (
          <button
            key={c.id}
            type="button"
            className={`pill ${context === c.id ? "pill-selected" : ""}`}
            onClick={() => {
              setContext(c.id);
              loadEducation(c.id);
            }}
            aria-pressed={context === c.id}
          >
            {c.label}
          </button>
        ))}
      </div>
      {loading && <div className="loading-inline" aria-live="polite"><span className="spinner" /> Loading…</div>}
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
      <p className="info-text small" style={{ marginTop: "0.75rem" }}>
        Simplified for learning. Not personal or financial advice.
      </p>
    </>
  );
}

