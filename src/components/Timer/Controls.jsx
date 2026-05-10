import React from 'react';
import './Controls.css';

export default function Controls({ running, onToggle, onReset, onSkip }) {
  return (
    <div className="controls" role="group" aria-label="Időzítő vezérlők">
      <button
        className="btn-secondary"
        onClick={onSkip}
        title="Következő szesszió"
        aria-label="Következő szesszió kihagyása"
      >
        <span className="btn-icon">⏭</span>
      </button>

      <button
        className="btn-main"
        onClick={onToggle}
        aria-label={running ? 'Szüneteltetés' : 'Indítás'}
      >
        <span className="btn-icon">{running ? '⏸' : '▶'}</span>
      </button>

      <button
        className="btn-secondary"
        onClick={onReset}
        title="Visszaállítás"
        aria-label="Időzítő visszaállítása"
      >
        <span className="btn-icon">↺</span>
      </button>
    </div>
  );
}
