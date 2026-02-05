import { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import '../styles/EditTransactionModal.css'


export const EditTransactionModal = ({ transaction, onClose, updateTransaction }) => {
  const [amount, setAmount] = useState(transaction.amount);
  const [category, setCategory] = useState(transaction.category);
  const [date, setDate] = useState(transaction.date);

  useEffect(() => {
    setAmount(transaction.amount);
    setCategory(transaction.category);
    setDate(transaction.date);
  }, [transaction]);


  const handleSave = async () => {
    try {
      const res = await axios.put(`http://localhost:5001/api/notes/${transaction._id}`, {
        amount, category, date
      });

      updateTransaction(transaction._id, res.data);
      toast.success('Transaction updated successfully');
      onClose();
    } catch (error) {
      console.log('Failed to update transaction', error);
      toast.error('Failed to update transaction');
    }
  }

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button className="close-btn" onClick={onClose}>✖</button>
        <h2>Edit Transaction</h2>
        <label>Amount:</label>
        <input className='inputs'
          type="number" value={amount} onChange={e => setAmount(e.target.value)} />
        
        <label>Category:</label>
        <select className='inputs'
          value={category} onChange={e => setCategory(e.target.value)}>
          <option value="Allowance">Allowance</option>
          <option value="Food">Food</option>
          <option value="Part-Time">Part Time Job</option>
          <option value="Gift">Gift</option>
          <option value="Other">Other</option>
        </select>

        <label>Date:</label>
        <input className='inputs'
          type="date" value={date} onChange={e => setDate(e.target.value)} />
        <button className='save-button' onClick={handleSave}>Save</button>
      </div>
    </div>
  );
}
