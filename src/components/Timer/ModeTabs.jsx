import React from 'react';
import './ModeTabs.css';
import { MODES } from '../../hooks/usePomodoro';

export default function ModeTabs({ activeMode, onSwitch }) {
  return (
    <nav className="mode-tabs" aria-label="Időzítő módok">
      {Object.entries(MODES).map(([key, { label }]) => (
        <button
          key={key}
          className={`mode-tab mode-tab--${key}${activeMode === key ? ' mode-tab--active' : ''}`}
          onClick={() => onSwitch(key)}
          aria-pressed={activeMode === key}
        >
          {label}
        </button>
      ))}
    </nav>
  );
}
