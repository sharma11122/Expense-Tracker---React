import React, { useContext } from "react";
import { ExpenseContext } from "../context/globalState.jsx";


const TransactionList = () => {

     const {transactions , deleteTransaction} = useContext(ExpenseContext)
  return (
     <div className="history">
        <h4>Transaction History</h4>
        <ul className="lists">
          {transactions.length==0 && <p>No Transation yet</p>}

           {transactions.map((txn)=>{
             
             return(
             <li key={txn.id} className={txn.amount>0?"credit" : "debit"}>
                  <p>{txn.detail}</p>
                <p>{txn.amount}</p>
                <button className="del_btn" onClick={()=>{deleteTransaction(txn.id)}}>X</button>
               
             </li>
             )
           })}
            {/* <li className="credit">
                <p>Salary</p>
                <p>+5000</p>
                <button className="del_btn">X</button>
            </li>
              <li className="debit">
                <p>Salary</p>
                <p>+5000</p>
                <button className="del_btn">X</button>
            </li> */}
        </ul>
     </div> 
  )
};

export default TransactionList;
