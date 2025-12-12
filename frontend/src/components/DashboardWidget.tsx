import React from 'react';

interface DashboardWidgetProps {
  title: string;
  value: string | number;
  trend?: {
    value: string;
    positive: boolean;
  };
  icon?: string;
  color?: string;
  children?: React.ReactNode;
}

const DashboardWidget: React.FC<DashboardWidgetProps> = ({ 
  title, 
  value, 
  trend,
  icon,
  color,
  children 
}) => {
  return (
    <div className="widget" style={color ? { borderLeft: `4px solid ${color}` } : {}}>
      {icon && <div className="widget-icon" style={color ? { color } : {}}>{icon}</div>}
      <h3>{title}</h3>
      <p>{value}</p>
      {trend && (
        <span className={`trend ${trend.positive ? 'positive' : 'negative'}`}>
          {trend.value}
        </span>
      )}
      {children && <div className="widget-content">{children}</div>}
    </div>
  );
};

export default DashboardWidget;