import React from 'react';
import Button from './Button';

interface ChartCardProps {
  title: string;
  children: React.ReactNode;
}

const ChartCard: React.FC<ChartCardProps> = ({ title, children }) => {
  return (
    <div className="chart-card">
      <div className="chart-header">
        <h3 className="chart-title">{title}</h3>
        <div className="chart-actions">
          <Button variant="ghost" size="sm" icon="⋮">⋮</Button>
        </div>
      </div>
      <div className="chart-placeholder">
        <div className="chart-placeholder-text">{children}</div>
      </div>
    </div>
  );
};

export default ChartCard;