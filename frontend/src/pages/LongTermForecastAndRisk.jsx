import React from 'react';
import { ProphetForecastTab } from "../components/ProphetForecastTab.jsx";
import { RiskPanel } from "../components/RiskPanel.jsx";
import { SectionHeader } from "../components/SectionHeader.jsx";

function LongTermForecastAndRisk({ risk, stockHistory, selectedSymbol }) {
  return (
    <>
      <div className="card main-card" id="section-prophet">
        <SectionHeader
          icon="chart"
          accent="purple"
          title="Long-term AI Trend Forecasting"
          subtitle="Educational predictions powered by machine learning"
        />
        <div className="section-body">
          <ProphetForecastTab />
        </div>
      </div>

      <div className="card main-card" id="section-risk">
        <SectionHeader
          icon="shield"
          accent="orange"
          title="Risk & Volatility Analysis"
          subtitle="Understand the risk profile of your investments"
        />
        <div className="section-body">
          <RiskPanel
            risk={risk}
            onGoToSearch={() => {
              // Note: The scrollIntoView logic might need adjustment if these sections are truly on separate pages.
              // For now, keeping it as is, but it won't scroll to a non-existent element on another page.
              const el = document.getElementById('section-search');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
          />
        </div>
      </div>
    </>
  );
}

export default LongTermForecastAndRisk;
