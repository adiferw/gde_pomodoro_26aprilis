import React from 'react';
import './Stats.css';

export default function Stats({ completed, focusMinutes, streak }) {
  return (
    <div className="stats-row" role="region" aria-label="Statisztikák">
      <div className="stat-card">
        <span className="stat-val">{completed}</span>
        <span className="stat-lbl">BEFEJEZETT</span>
      </div>
      <div className="stat-card">
        <span className="stat-val">{focusMinutes} p</span>
        <span className="stat-lbl">FÓKUSZ IDŐ</span>
      </div>
      <div className="stat-card">
        <span className="stat-val">{streak}</span>
        <span className="stat-lbl">SOROZAT</span>
      </div>
    </div>
  );
}
