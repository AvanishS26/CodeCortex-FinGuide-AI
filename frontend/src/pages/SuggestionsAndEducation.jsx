import React from 'react';
import { Recommendations } from "../components/Recommendations.jsx";
import { EducationPanel } from "../components/EducationPanel.jsx";
import { SectionHeader } from "../components/SectionHeader.jsx";

function SuggestionsAndEducation() {
  return (
    <>
      <div className="card main-card" id="section-suggestions">
        <SectionHeader
          icon="sparkles"
          accent="green"
          title="Personalized Suggestions"
          subtitle="AI-powered recommendations tailored to your preferences"
        />
        <div className="section-body">
          <Recommendations />
        </div>
      </div>

      <div className="card main-card" id="section-learn">
        <SectionHeader
          icon="book"
          accent="purple"
          title="Financial Literacy Hub"
          subtitle="Learn the fundamentals of investing and financial markets"
        />
        <div className="section-body">
          <EducationPanel />
        </div>
      </div>
    </>
  );
}

export default SuggestionsAndEducation;
