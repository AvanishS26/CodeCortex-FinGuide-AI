import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AppHeader from "./components/AppHeader.jsx";
import { AppFooter } from "./components/AppFooter.jsx";
import StockAndShortTermForecast from "./pages/StockAndShortTermForecast.jsx";
import LongTermForecastAndRisk from "./pages/LongTermForecastAndRisk.jsx";
import SuggestionsAndEducation from "./pages/SuggestionsAndEducation.jsx";
import PrivacyPolicy from "./pages/PrivacyPolicy.jsx";
import TermsOfService from "./pages/TermsOfService.jsx";
import ExpandedDisclaimer from "./pages/ExpandedDisclaimer.jsx";

function App() {
  const [selectedSymbol, setSelectedSymbol] = useState("AAPL");
  const [stockHistory, setStockHistory] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [risk, setRisk] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  return (
    <BrowserRouter>
      <div className="app-shell">
        <AppHeader />

        <main className="app-main">
          <Routes>
            <Route path="/" element={<Navigate to="/stock-short-term-forecast" replace />} />
            <Route
              path="/stock-short-term-forecast"
              element={
                <StockAndShortTermForecast
                  selectedSymbol={selectedSymbol}
                  setSelectedSymbol={setSelectedSymbol}
                  setStockHistory={setStockHistory}
                  setForecast={setForecast}
                  setRisk={setRisk}
                  setError={setError}
                  setLoading={setLoading}
                  loading={loading}
                  stockHistory={stockHistory}
                  forecast={forecast}
                  error={error}
                />
              }
            />
            <Route
              path="/long-term-forecast-risk"
              element={
                <LongTermForecastAndRisk
                  risk={risk}
                  stockHistory={stockHistory}
                  selectedSymbol={selectedSymbol}
                />
              }
            />
            <Route path="/suggestions-education" element={<SuggestionsAndEducation />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-of-service" element={<TermsOfService />} />
            <Route path="/expanded-disclaimer" element={<ExpandedDisclaimer />} />
          </Routes>

          <div className="disclaimer-box">
            <strong>Educational purpose:</strong> This content is designed for learning about financial concepts. It does not account for your personal situation and is not professional financial advice. Always consult a qualified financial advisor before making investment decisions.
          </div>
        </main>

        <AppFooter />

        <button type="button" className="help-fab" aria-label="Help">?</button>
      </div>
    </BrowserRouter>
  );
}

export default App;

