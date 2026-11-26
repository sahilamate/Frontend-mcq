import React from 'react';
import './Badge.css';

export function Badge({ children, variant = 'neutral', size = 'sm', className = '' }) {
  return (
    <span className={`ui-badge ui-badge--${variant} ui-badge--${size} ${className}`}>
      {children}
    </span>
  );
}
