import { useEffect, useState } from 'react';
import Header from './components/Header';
import SummaryCards from './components/SummaryCards';
import InputForms from './components/InputForms';
import TransactionHistory from './components/TransactionHistory';
import { RateLimitUI } from './components/RateLimitUi';
import toast from 'react-hot-toast';
import axios from 'axios';

const App = () => {
  const [transactions, setTransactions] = useState([]);
  const [isRateLimit, setIsRateLimit] = useState(false);
  // const [ notes, setNotes ] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const res = await axios.get("http://localhost:5001/api/notes");
        console.log(res.data);
        setTransactions(res.data);
        setIsRateLimit(false);
      } catch (error) {
        console.log('error fetching notes');
        console.log(error.response);
        if(error.response?.status === 429) {
          setIsRateLimit(true);
        } else {
          toast.error('Failed to load')
        }

      } finally {
        setLoading(false);
      }
    }
    fetchNotes(); // means execute the one inside the try 
  }, []);


  // for localstorage
  // useState(() => {
  //   try {
  //     const saved = localStorage.getItem('budget-tracker');
  //     return saved ? JSON.parse(saved) : [];
  //   } catch (error) {
  //     return [];
  //   }
  // });

  // useEffect(() => {
  //   localStorage.setItem('budget-tracker', JSON.stringify(transactions));
  // }, [transactions]);

  const addIncome = (incomeData) => {
    setTransactions(prev => [...prev, incomeData]);
    toast.success('Income added successfully💸')
  };

  const addExpense = (expenseData) => {
    setTransactions(prev => [...prev, expenseData]);
    toast.success('Expense added successfully')
  };

  const deleteTransaction = async (id) => {
    try {
      // delete from backend
      await axios.delete(`http://localhost:5001/api/notes/${id}`);

      // update frontend state
      setTransactions(prev => prev.filter(transaction => transaction._id !== id));

      toast.success('Transaction deleted successfully 🗑️');
    } catch (error) {
      console.error('Error deleting transaction', error);
      toast.error('Failed to delete transaction');
    }
  };

  const updateTransaction = async (id, updatedTransaction) => {
    try {
      const res = await axios.put(`http://localhost:5001/api/notes/${id}`, updatedTransaction);

      // update frontend state
      setTransactions(prev => 
        prev.map(transaction => 
          transaction._id === id ? res.data : transaction
        )
      );

    } catch (error) { 
      console.log('Error updating transaction', error);
      toast.error('Failed to update transaction');
    }
  }

  return (
    <div className="App">
      <Header />

      {isRateLimit ? <RateLimitUI /> :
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
            updateTransaction={updateTransaction}
          />
        </main>
      }
    </div>
  );
};

export default App;
