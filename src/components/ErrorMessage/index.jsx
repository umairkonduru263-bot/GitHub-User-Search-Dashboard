import React from 'react';
import { AlertCircle } from 'lucide-react';
import './index.css';

const ErrorMessage = ({ message }) => {
  return (
    <div className="error-container">
      <AlertCircle className="error-icon" size={32} />
      <p className="error-text">{message}</p>
    </div>
  );
};

export default ErrorMessage;
