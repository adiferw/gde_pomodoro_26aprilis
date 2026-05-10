import React from 'react';
import './TimerRing.css';
import { formatTime } from '../../utils/formatTime';

const RADIUS = 115;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function TimerRing({ remaining, total, mode, modeLabel }) {
  const progress = total > 0 ? remaining / total : 1;
  const offset   = CIRCUMFERENCE * (1 - progress);

  return (
    <div className="timer-ring-wrap">
      <svg
        width="260"
        height="260"
        viewBox="0 0 260 260"
        className="timer-ring-svg"
        aria-hidden="true"
      >
        <circle className="ring-bg" cx="130" cy="130" r={RADIUS} />
        <circle
          className={`ring-progress ring-progress--${mode}`}
          cx="130"
          cy="130"
          r={RADIUS}
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={offset}
        />
      </svg>

      <div className="timer-display">
        <time className="time-text" dateTime={`PT${Math.floor(remaining / 60)}M${remaining % 60}S`}>
          {formatTime(remaining)}
        </time>
        <span className="mode-label">{modeLabel}</span>
      </div>
    </div>
  );
}
