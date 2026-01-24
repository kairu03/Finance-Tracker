import React from 'react';

const TransactionItem = ({ icon, amount, description, date, type, deleteTransaction, id }) => {
  return (
    <div className={`transaction-item ${type}-item`}>
      <span className="transaction-icon">{icon}</span>
      <div className="transaction-details">
        <span className={`transaction-amount ${type === 'income' ? 'income-amount' : 'expense-amount'}`}>
          {amount}
        </span>
        <span className="transaction-description">{description}</span>
        <span className="transaction-date">{date}</span>
      </div>
      <button className="delete-btn" 
        onClick={() => deleteTransaction(id)}>🗑️</button>
    </div>
  );
};

export default TransactionItem;
