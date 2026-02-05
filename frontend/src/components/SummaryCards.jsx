import SummaryCard from './SummaryCard';
import '../styles/SummaryCards.css';

const SummaryCards = ({ transactions }) => {
  
  const totalIncome = transactions.reduce((total, transaction) => {
    if (transaction.type === 'income') {
      return total + Number(transaction.amount);
    }
    return total;
  }, 0);

  const totalExpense = transactions.reduce((total, transaction) => {
    if (transaction.type === 'expense') {
      return total + Number(transaction.amount);
    }
    return total;
  }, 0);

  const balance = totalIncome - totalExpense;

  return (
    <section className="summary-cards">
      <SummaryCard
        icon="➕"
        title="Balance"
        amount={`P ${balance}`}
        bgIcon="💼"
        cardType="balance-card"
      />
      <SummaryCard
        icon="✏️"
        title="Income"
        amount={`P ${totalIncome}`}
        bgIcon="💵"
        cardType="income-card"
      />
      <SummaryCard
        icon="➕"
        title="Expenses"
        amount={`P ${totalExpense}`}
        bgIcon="🛒"
        cardType="expenses-card"
      />
    </section>
  );
};

export default SummaryCards;
