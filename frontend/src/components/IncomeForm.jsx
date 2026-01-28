import { useState } from 'react';
import dayjs from 'dayjs';
import toast from 'react-hot-toast';
import axios from 'axios';

const IncomeForm = ({ addIncome }) => {
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Allowance');
  const [date, setDate] = useState('');

  const handleSubmitIncome = async (event) => {
    event.preventDefault();

    // Prepare the transaction object
    const transaction = {
      type: 'income',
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
      addIncome(res.data);

      // Reset form
      setAmount('');
      setCategory('Allowance'); // reset to default
      setDate('');

    } catch (error) {
      console.error('Error adding transaction', error);
      toast.error('Failed to add transaction');
    }
  };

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
            autoComplete='off'
          />
        </div>
        <div className="form-group">
          <label htmlFor="income-category">category</label>
          <select
            id="income-category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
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
          disabled={!amount || Number.isNaN(Number(amount)) || Number(amount) <= 0}
        >+ Add Income
        </button>
      </form>
    </div>
  );
};

export default IncomeForm;
