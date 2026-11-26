import React from 'react';
import './Card.css';

export function Card({ children, className = '', padding = 'md', onClick }) {
  return (
    <div
      className={`ui-card ui-card--pad-${padding} ${onClick ? 'ui-card--clickable' : ''} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
}
