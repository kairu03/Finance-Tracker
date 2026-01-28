import { useState } from 'react';
import dayjs from 'dayjs';
import React from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const ExpenseForm = ({ addExpense }) => {
  const [ amount, setAmount ] = useState('');
  const [ category, setCategory ] = useState('Food');
  const [ date, setDate ] = useState('');

  const handleSubmitExpense = async (event) => {
    event.preventDefault();

    // Prepare the transaction object
    const transaction = {
      type: 'expense',
      amount,
      category, // now using category instead of source
      date: date || dayjs().format('YYYY-MM-DD')

    };

    try {
      // Send to backend first
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/notes`,
        transaction
      );

      // Add to frontend state after backend succeeds
      addExpense(res.data);

      // Reset form
      setAmount('');
      setCategory('Food'); // reset to default
      setDate('');

    } catch (error) {
      console.error('Error adding transaction', error);
      toast.error('Failed to add transaction');
    }
  };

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
            autoComplete='off'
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
          disabled={!amount || Number.isNaN(Number(amount)) || Number(amount) <= 0}
          >
          <span>🗑️</span> Add Expense
        </button>
      </form>
    </div>
  );
};

export default ExpenseForm;
