import React from 'react';
import './InfoCard.css';

const InfoCard = ({ 
  title, 
  icon: Icon, 
  children, 
  footer, 
  status = 'default',
  className = '' 
}) => {
  return (
    <div className={`info-card shadow-soft animate-fade-in ${status} ${className}`}>
      <div className="info-card-header">
        {Icon && <Icon size={24} className="info-card-icon" />}
        <span className="info-card-title">{title}</span>
      </div>
      <div className="info-card-body">
        {children}
      </div>
      {footer && (
        <div className="info-card-footer">
          {footer}
        </div>
      )}
    </div>
  );
};

export default InfoCard;
