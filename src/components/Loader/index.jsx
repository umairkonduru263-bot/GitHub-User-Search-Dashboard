import React from 'react';
import { Loader2 } from 'lucide-react';
import './index.css';

const Loader = () => {
  return (
    <div className="loader-container">
      <Loader2 className="loader-icon" size={48} />
      <p>Fetching user data...</p>
    </div>
  );
};

export default Loader;
