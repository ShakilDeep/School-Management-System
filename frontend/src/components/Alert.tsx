import React from 'react';

interface AlertProps {
  children: React.ReactNode;
  variant?: 'success' | 'error' | 'warning' | 'info';
  title?: string;
  dismissible?: boolean;
  onDismiss?: () => void;
  className?: string;
}

const Alert: React.FC<AlertProps> = ({ 
  children, 
  variant = 'info',
  title,
  dismissible = false,
  onDismiss,
  className = ''
}) => {
  const baseClasses = 'alert';
  const variantClasses = `alert-${variant}`;
  
  const combinedClasses = `${baseClasses} ${variantClasses} ${className}`.trim();
  
  return (
    <div className={combinedClasses} role="alert">
      <div className="alert-content">
        {title && <h4 className="alert-title">{title}</h4>}
        <div className="alert-message">{children}</div>
      </div>
      {dismissible && (
        <button 
          className="alert-close"
          onClick={onDismiss}
          aria-label="Close alert"
        >
          ×
        </button>
      )}
    </div>
  );
};

export default Alert;