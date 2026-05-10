import React from 'react';
import './Settings.css';

const SLIDERS = [
  { key: 'work',   label: 'Munkaidő',       min: 1,  max: 60, unit: 'p' },
  { key: 'break',  label: 'Rövid szünet',   min: 1,  max: 30, unit: 'p' },
  { key: 'long',   label: 'Hosszú szünet',  min: 5,  max: 60, unit: 'p' },
  { key: 'cycles', label: 'Ciklusok száma', min: 2, max: 6, unit: '' },
];

export default function Settings({ settings, onUpdate }) {
  return (
    <section className="settings-panel" aria-label="Beállítások">
      <h2 className="settings-title">⚙ Beállítások</h2>

      {SLIDERS.map(({ key, label, min, max, unit }) => (
        <div className="setting-row" key={key}>
          <label htmlFor={`setting-${key}`} className="setting-label">
            {label}
          </label>
          <input
            id={`setting-${key}`}
            type="range"
            min={min}
            max={max}
            step={1}
            value={settings[key]}
            onChange={e => onUpdate(key, e.target.value)}
            className="setting-slider"
            aria-valuemin={min}
            aria-valuemax={max}
            aria-valuenow={settings[key]}
            aria-valuetext={`${settings[key]}${unit}`}
          />
          <span className="setting-val" aria-live="polite">
            {settings[key]}{unit}
          </span>
        </div>
      ))}
    </section>
  );
}
