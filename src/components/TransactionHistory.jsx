import React from 'react';
import TransactionItem from './TransactionItem';

const TransactionHistory = ({ transactions, deleteTransaction}) => {
  

  const column1 = transactions.filter((_, index) => index % 2 === 0);
  const column2 = transactions.filter((_, index) => index % 2 === 1);

  return (
    <section className="transaction-history">
      <div className="history-header">
        <h2>Transaction History</h2>
        <div className="history-controls">
          <select className="filter-dropdown">
            <option>Filter by Type | All</option>
            <option>Income</option>
            <option>Expense</option>
          </select>
          <div className="search-bar">
            <span className="search-icon">🔍</span>
            <input type="text" placeholder="Q Search" />
          </div>
        </div>
      </div>
      
      <div className="transaction-list">
        <div className="transaction-column">
          {column1.map((transaction) => (
            <TransactionItem
              key={transaction.id}
              icon={transaction.type === 'income' ? "➕" :  "➖"}
              amount={transaction.amount}
              description={transaction.source || transaction.category}
              date={transaction.date}
              type={transaction.type}
              id={transaction.id}
              deleteTransaction={deleteTransaction}
            />
          ))}
        </div>
        <div className="transaction-column">
          {column2.map((transaction) => (
            <TransactionItem
              key={transaction.id}
              icon={transaction.type === 'income' ? "➕" :  "➖"}
              amount={transaction.amount}
              description={transaction.source || transaction.category}
              date={transaction.date}
              type={transaction.type}
              id={transaction.id}
              deleteTransaction={deleteTransaction}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TransactionHistory;
