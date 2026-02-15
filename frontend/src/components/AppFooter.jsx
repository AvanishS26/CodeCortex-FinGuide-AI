import React from "react";
import { Link } from "react-router-dom";

export function AppFooter() {
  return (
    <footer className="app-footer">
      <div className="footer-inner">
        <div className="footer-col footer-brand">
          <div className="footer-logo">
            <span className="footer-logo-icon" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>
            </span>
            <span>FinGuide AI</span>
          </div>
          <p className="footer-desc">
            An educational platform for learning about stock analysis, risk management, and financial literacy.
          </p>
          <a href="mailto:contact@finguide.ai" className="footer-contact">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><path d="m22 6-10 7L2 6"/></svg>
            contact@finguide.ai
          </a>
        </div>
        <div className="footer-col">
          <h3 className="footer-heading">Features</h3>
          <ul className="footer-links">
            <li><Link to="/stock-short-term-forecast">Stock Search & Short-term Forecast</Link></li>
            <li><Link to="/long-term-forecast-risk">Long-term Forecast & Risk</Link></li>
            <li><Link to="/suggestions-education">Suggestions & Education</Link></li>
          </ul>
        </div>
        <div className="footer-col">
          <h3 className="footer-heading">Legal</h3>
          <ul className="footer-links">
            <li><Link to="/privacy-policy">Privacy Policy</Link></li>
            <li><Link to="/terms-of-service">Terms of Service</Link></li>
            <li><Link to="/expanded-disclaimer">Expanded Disclaimer</Link></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} FinGuide AI. All rights reserved.</span>
        <span className="footer-bottom-disclaimer">Educational decision-support only. Not financial advice.</span>
      </div>
    </footer>
  );
}
