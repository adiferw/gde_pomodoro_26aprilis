import React from 'react';
import './SessionDots.css';

export default function SessionDots({ completed, total }) {
  return (
    <div className="session-dots" aria-label={`${completed} / ${total} szesszió teljesítve`}>
      {Array.from({ length: total }, (_, i) => (
        <span
          key={i}
          className={`session-dot${i < completed ? ' session-dot--filled' : ''}`}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}
