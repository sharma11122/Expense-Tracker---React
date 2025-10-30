import React, { useContext } from "react";
import { ExpenseContext } from "../context/globalState";

const IncomeExpense = () => {

  const { transactions } = useContext(ExpenseContext);

  // Extract only the amounts from all transactions
  const amounts = transactions.map((txn) => txn.amount);

  console.log(amounts)
  console.log(typeof(amounts))

  // Calculate income (positive values only)
  const income = amounts
    .filter((item) => item > 0)
    .reduce((acc, item) => acc + item, 0)
    .toFixed(2);

  // Calculate expense (negative values only)
  const expense = (
    amounts.filter((item) => item < 0).reduce((acc, item) => acc + item, 0) * -1
  ).toFixed(2);
  return (
    <div className="income_expense">
      <div className="income_section">
        <h4>Income</h4>
        <p id="plus">+₹ {income}</p>
      </div>
      <div className="expense_section">
        <h4>Expense</h4>
        <p id="minus">-₹ {expense}</p>
      </div>
    </div>
  );
};

export default IncomeExpense;
