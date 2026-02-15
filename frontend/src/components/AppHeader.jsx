import React from 'react';
import { NavLink } from 'react-router-dom';

function AppHeader() {
  return (
    <header className="hero">
      <div className="hero-content">
        <div className="hero-pill">
          <span className="hero-pill-dot" />
          Educational Investment Platform
        </div>
        <h1 className="hero-title">
          FinGuide <span className="hero-title-accent">AI</span>
        </h1>
        <p className="hero-tagline">
          Professional-grade tools for exploring stock trends, risk analysis, and financial literacy.
        </p>
        <p className="hero-disclaimer">Educational decision-support only. Not financial advice.</p>
      </div>
      <nav className="main-nav">
        <ul>
          <li>
            <NavLink to="/stock-short-term-forecast" className={({ isActive }) => isActive ? "active" : undefined}>
              Stock Search & Short-term Forecast
            </NavLink>
          </li>
          <li>
            <NavLink to="/long-term-forecast-risk" className={({ isActive }) => isActive ? "active" : undefined}>
              Long-term Forecast & Risk
            </NavLink>
          </li>
          <li>
            <NavLink to="/suggestions-education" className={({ isActive }) => isActive ? "active" : undefined}>
              Suggestions & Education
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default AppHeader;
