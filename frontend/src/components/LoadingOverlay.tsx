import React from 'react';
import LoadingSpinner from './LoadingSpinner';

interface LoadingOverlayProps {
  isLoading: boolean;
  message?: string;
}

const LoadingOverlay: React.FC<LoadingOverlayProps> = ({ 
  isLoading, 
  message = 'Loading...' 
}) => {
  if (!isLoading) return null;

  return (
    <div className="loading-overlay">
      <LoadingSpinner />
      {message && <p className="loading-message">{message}</p>}
    </div>
  );
};

export default LoadingOverlay;