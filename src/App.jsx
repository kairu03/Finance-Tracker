import { useEffect, useState } from 'react';
import React from 'react';
import Header from './components/Header';
import SummaryCards from './components/SummaryCards';
import InputForms from './components/InputForms';
import TransactionHistory from './components/TransactionHistory';


const App = () => {
  const [transactions, setTransactions] = useState(() => {
    try {
      const saved = localStorage.getItem('budget-tracker');
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('budget-tracker', JSON.stringify(transactions));
  }, [transactions]);

  const addIncome = (incomeData) => {
    setTransactions(prev => [...prev, incomeData]);
  };

  const addExpense = (expenseData) => {
    setTransactions(prev => [...prev, expenseData]);
  };

  const deleteTransaction = (id) => {
    setTransactions(prev => prev.filter(transaction => transaction.id !== id));
  };

  return (
    <div className="App">
      <Header />
      <main className="main-content">
        <SummaryCards 
          transactions={transactions}
        />
        <InputForms 
          addIncome={addIncome}
          addExpense={addExpense}
        />
        <TransactionHistory 
          transactions={transactions}
          deleteTransaction={deleteTransaction}
        />
      </main>
    </div>
  );
};

export default App;
