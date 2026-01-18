import { useState } from 'react';
import dayjs from 'dayjs';
import React from 'react';

const ExpenseForm = ({ addExpense }) => {
  const [ amount, setAmount ] = useState('');
  const [ category, setCategory ] = useState('Food');
  const [ date, setDate ] = useState('');

  const handleSubmitExpense = (event) => {
    event.preventDefault();

    // Validate that amount is a valid number - prevent submission if invalid
    const amountValue = Number(amount);
    if (!amount || Number.isNaN(amountValue) || amountValue <= 0) {
      return; // Don't submit if amount is not a valid positive number
    }

    const dateToday = dayjs().format('YYYY-MM-DD');

    const transaction = {
      id: crypto.randomUUID(),
      type: "expense",
      amount,
      category,
      date: dateToday
    }

    addExpense(transaction);
    setAmount('');
    setCategory('Food');
    setDate('');
  }

  // Calculate isDisabled during render so it can be used in the button's disabled prop
  const amountValue = Number(amount);
  const isDisabled = !amount || Number.isNaN(amountValue) || amountValue <= 0;

  return (
    <div className="form-container expense-form">
      <div className="form-header">
        <span className="form-icon">➖</span>
        <h2>Add Expense</h2>
      </div>
      <form className="form" onSubmit={handleSubmitExpense}>
        <div className="form-group">
          <label htmlFor="expense-amount">Amount</label>
          <input
            type="text"
            id="expense-amount"
            placeholder="Enter amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label htmlFor="expense-category">Category</label>
          <select id="expense-category" 
              value={category}
              onChange={(e) => setCategory(e.target.value)}>
            <option>Food</option>
            <option>Transport</option>
            <option>School Supplies</option>
            <option>Entertainment</option>
            <option>Other</option>
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="expense-date">Date</label>
          <input
            type="date"
            id="expense-date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>
        <button 
          type="submit" 
          className="btn btn-expense"
          disabled={isDisabled}
          >
          <span>🗑️</span> Add Expense
        </button>
      </form>
    </div>
  );
};

export default ExpenseForm;
