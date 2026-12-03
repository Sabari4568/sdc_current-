import React from 'react';
import { Loader2 } from 'lucide-react';
import './LoadingSpinner.css';

export default function LoadingSpinner({ fullPage = false, message = 'Loading...' }) {
  if (fullPage) {
    return (
      <div className="spinner-overlay">
        <div className="spinner-box">
          <Loader2 className="spinner-icon spin" size={48} />
          <p className="spinner-message">{message}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="spinner-inline">
      <Loader2 className="spinner-icon spin" size={24} />
      <span>{message}</span>
    </div>
  );
}
