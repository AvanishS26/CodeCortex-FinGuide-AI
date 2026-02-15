import React from 'react';
import { StockSearch } from "../components/StockSearch.jsx";
import { ForecastChart } from "../components/ForecastChart.jsx";
import { SectionHeader } from "../components/SectionHeader.jsx";

function StockAndShortTermForecast({
  selectedSymbol,
  setSelectedSymbol,
  setStockHistory,
  setForecast,
  setRisk,
  setError,
  setLoading,
  loading,
  stockHistory,
  forecast,
  error,
}) {
  return (
    <>
      <div className="card main-card" id="section-search">
        <SectionHeader
          icon="search"
          accent="blue"
          title="Stock Search & Data"
          subtitle="Explore historical price trends and patterns"
        />
        <div className="section-body">
          <StockSearch
            selectedSymbol={selectedSymbol}
            setSelectedSymbol={setSelectedSymbol}
            setStockHistory={setStockHistory}
            setForecast={setForecast}
            setRisk={setRisk}
            setError={setError}
            setLoading={setLoading}
            loading={loading}
            hasData={!!stockHistory}
            symbol={selectedSymbol}
          />
          {error && <div className="error" role="alert">{error}</div>}
          {loading && <div className="loading-inline" aria-live="polite"><span className="spinner" /> Loading price data and forecasts…</div>}
        </div>
      </div>

      <div className="card main-card" id="section-forecast">
        <SectionHeader
          icon="chart"
          accent="purple"
          title="Short-term AI Trend Forecasting"
          subtitle="Educational predictions powered by machine learning"
        />
        <div className="section-body">
          <ForecastChart
            stockHistory={stockHistory}
            forecast={forecast}
            symbol={selectedSymbol}
            onGoToSearch={() => {
              const el = document.getElementById('section-search');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
          />
        </div>
      </div>
    </>
  );
}

export default StockAndShortTermForecast;
