import React from 'react';

interface ProgressBarProps {
  value: number;
  max?: number;
  label?: string;
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger';
  showPercentage?: boolean;
  className?: string;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ 
  value, 
  max = 100,
  label,
  variant = 'primary',
  showPercentage = true,
  className = ''
}) => {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));
  
  const baseClasses = 'progress-bar';
  const variantClasses = `progress-bar-${variant}`;
  
  const combinedClasses = `${baseClasses} ${variantClasses} ${className}`.trim();
  
  return (
    <div className={combinedClasses}>
      {label && (
        <div className="progress-label">
          <span className="progress-text">{label}</span>
          {showPercentage && (
            <span className="progress-percentage">{Math.round(percentage)}%</span>
          )}
        </div>
      )}
      <div className="progress-track">
        <div 
          className="progress-fill" 
          style={{ width: `${percentage}%` }}
          role="progressbar"
          aria-valuenow={value}
          aria-valuemin={0}
          aria-valuemax={max}
        ></div>
      </div>
    </div>
  );
};

export default ProgressBar;