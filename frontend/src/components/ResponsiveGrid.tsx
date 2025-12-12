import React from 'react';

interface ResponsiveGridProps {
  children: React.ReactNode;
  columns?: {
    xs?: number;
    sm?: number;
    md?: number;
    lg?: number;
    xl?: number;
  };
  gap?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const ResponsiveGrid: React.FC<ResponsiveGridProps> = ({ 
  children, 
  columns = { xs: 1, sm: 2, md: 3, lg: 4, xl: 4 },
  gap = 'md',
  className = ''
}) => {
  const baseClasses = 'responsive-grid';
  const gapClass = `gap-${gap}`;
  
  const columnClasses = Object.entries(columns)
    .map(([breakpoint, count]) => `grid-cols-${breakpoint}-${count}`)
    .join(' ');
  
  const combinedClasses = `${baseClasses} ${columnClasses} ${gapClass} ${className}`.trim();
  
  return (
    <div className={combinedClasses}>
      {children}
    </div>
  );
};

export default ResponsiveGrid;