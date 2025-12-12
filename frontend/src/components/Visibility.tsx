import React from 'react';

interface VisibilityProps {
  children: React.ReactNode;
  show?: {
    xs?: boolean;
    sm?: boolean;
    md?: boolean;
    lg?: boolean;
    xl?: boolean;
  };
  hide?: {
    xs?: boolean;
    sm?: boolean;
    md?: boolean;
    lg?: boolean;
    xl?: boolean;
  };
  className?: string;
}

const Visibility: React.FC<VisibilityProps> = ({ 
  children, 
  show,
  hide,
  className = ''
}) => {
  const baseClasses = 'visibility-wrapper';
  
  // Build classes for show breakpoints
  const showClasses = show 
    ? Object.entries(show)
        .filter(([_, value]) => value)
        .map(([breakpoint]) => `show-${breakpoint}`)
        .join(' ')
    : '';
  
  // Build classes for hide breakpoints
  const hideClasses = hide 
    ? Object.entries(hide)
        .filter(([_, value]) => value)
        .map(([breakpoint]) => `hide-${breakpoint}`)
        .join(' ')
    : '';
  
  const combinedClasses = `${baseClasses} ${showClasses} ${hideClasses} ${className}`.trim();
  
  return (
    <div className={combinedClasses}>
      {children}
    </div>
  );
};

export default Visibility;