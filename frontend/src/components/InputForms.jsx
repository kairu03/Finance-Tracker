import IncomeForm from './IncomeForm';
import ExpenseForm from './ExpenseForm';
import '../styles/InputForms.css';

const InputForms = ( { addIncome, addExpense } ) => {
  
  return (  
    <section className="input-forms">
      <IncomeForm addIncome={addIncome}/>
      <ExpenseForm addExpense={addExpense}/>
    </section>
  );
};

export default InputForms;
