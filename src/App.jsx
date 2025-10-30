import React from "react";
import './App.css'
import Balance from "./components/Balance";
import IncomeExpense from "./components/IncomeExpense";
import AddTransaction from "./components/AddTransaction";
import TransactionList from "./components/TransactionList";

const App = () => {
  return (
    <>
      <div className="container">
        <h2>Expense Tracker</h2>
        <div className="main_box">
          <Balance />
          <IncomeExpense />
          <AddTransaction />
          <TransactionList />
        </div>
      </div>
    </>
  );
};

export default App;
