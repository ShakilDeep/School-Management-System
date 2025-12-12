import React from 'react';

interface PageTitleProps {
  title: string;
  actions?: React.ReactNode;
}

const PageTitle: React.FC<PageTitleProps> = ({ title, actions }) => {
  return (
    <div className="section-header">
      <h2 className="page-title">{title}</h2>
      {actions && <div className="section-actions">{actions}</div>}
    </div>
  );
};

export default PageTitle;