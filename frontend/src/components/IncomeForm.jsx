import { useState } from 'react';
import dayjs from 'dayjs';
import React from 'react';

const IncomeForm = ({ addIncome }) => {
  const [ amount, setAmount ] = useState('');
  const [ source, setSource ] = useState('Allowance');
  const [ date, setDate ] = useState('');

  const handleSubmitIncome = (event) => {
    event.preventDefault();

    const dateToday = dayjs().format('YYYY-MM-DD');

    const transaction = {
      id: crypto.randomUUID(),
      type: "income",
      amount,
      source,
      date: dateToday
    }
    addIncome(transaction);
    setAmount('');
    setSource('Allowance');
    setDate('');
  }

  const amountValue = Number(amount);
  const isDisabled = !amount || Number.isNaN(amountValue) || amountValue <= 0;

  
  return (
    <div className="form-container income-form">
      <div className="form-header">
        <span className="form-icon">➕</span>
        <h2>Add Income</h2>
      </div>
      <form className="form" onSubmit={handleSubmitIncome}>
        <div className="form-group">
          <label htmlFor="income-amount">Amount</label>
          <input
            type="text"
            id="income-amount"
            placeholder="Enter amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label htmlFor="income-source">Source</label>
          <select 
              id="income-source" 
              value={source} 
              onChange={(e) => setSource(e.target.value)}
              >
            <option>Allowance</option>
            <option>Part-time Job</option>
            <option>Gift</option>
            <option>Other</option>
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="income-date">Date</label>
          <input
            type="date"
            id="income-date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>
        <button 
          type="submit" 
          className="btn btn-income"
          disabled={isDisabled}
          >+ Add Income
        </button>
      </form>
    </div>
  );
};

export default IncomeForm;
