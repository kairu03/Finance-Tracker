import React from 'react';

const SummaryCard = ({ icon, title, amount, bgIcon, cardType }) => {
  return (
    <div className={`card ${cardType}`}>
      <div className="card-header">
        <span className="card-icon">{icon}</span>
        <h3>{title}</h3>
      </div>
      <div className="card-content">
        <p className="card-amount">{amount}</p>
        <div className="card-bg-icon">{bgIcon}</div>
      </div>
    </div>
  );
};

export default SummaryCard;
