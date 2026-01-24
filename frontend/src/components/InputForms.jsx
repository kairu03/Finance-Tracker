import React from 'react';
import IncomeForm from './IncomeForm';
import ExpenseForm from './ExpenseForm';

const InputForms = ( { addIncome, addExpense } ) => {
  
  return (  
    <section className="input-forms">
      <IncomeForm addIncome={addIncome}/>
      <ExpenseForm addExpense={addExpense}/>
    </section>
  );
};

export default InputForms;
