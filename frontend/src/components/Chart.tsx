import React from 'react';

interface ChartProps {
  title: string;
  type: 'line' | 'bar' | 'pie' | 'area';
  data: any[]; // In a real app, this would be more specific
}

const Chart: React.FC<ChartProps> = ({ title, type, data }) => {
  return (
    <div className="chart">
      <h3>{title}</h3>
      <div className="chart-placeholder">
        [{type.charAt(0).toUpperCase() + type.slice(1)} Chart]
      </div>
    </div>
  );
};

export default Chart;