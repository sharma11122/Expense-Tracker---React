import React, { useContext } from "react";
import { ExpenseContext } from "../context/globalState";

const Balance = () => {

  const {transactions}=useContext(ExpenseContext)
   
  const amounts = transactions.map((cur) => cur.amount);

  const total = amounts.reduce((acc, item) => acc + item, 0).toFixed(2);

  return (
    <div className="balance_box">
      <h4>Your Balance</h4>
      <h2> ₹{total}</h2>
    </div>
  );
};

export default Balance;
