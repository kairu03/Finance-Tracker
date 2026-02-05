import '../styles/TransactionItem.css';

const TransactionItem = ({ 
  icon, amount, description, date, type, deleteTransaction, id, editTransaction }) => {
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
      <button className="edit-button" 
        onClick={editTransaction}>Edit</button>
      <button className="delete-button" 
        onClick={() => deleteTransaction(id)}>🗑️</button>
    </div>
  );
};

export default TransactionItem;
