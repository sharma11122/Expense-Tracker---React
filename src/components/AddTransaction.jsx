import React, { useContext, useState } from 'react'
import { ExpenseContext } from '../context/globalState.jsx'

const AddTransaction = () => {

  const [detail , setDetails]=useState("")
  const [amount , setAmount]=useState("")
   
  const {addTransaction}=useContext(ExpenseContext)

  const handleTransactionDetails=(e)=>{
     
    e.preventDefault();

    if(detail.trim()==='' || amount.trim()==='') return


    const newTransaction={
      id:Date.now(),
      detail,
      amount:+amount
    }

    addTransaction(newTransaction)
    setDetails('')
    setAmount('')
    
  }

  return (
    <div className="transaction">
      <h4>Add New Transaction</h4>
      <form onSubmit={handleTransactionDetails}>
        <label htmlFor='detail'>Transition Descprition</label>
        <input type="text" id="detail" name="details" placeholder="Enter Description" value={detail} autoComplete='off'
          onChange={(e)=>{setDetails(e.target.value)}}
        />

        <label htmlFor='amount'>Amount (- = Expense ,+ = Income)</label>
        <input type="number" name="amount" placeholder='Amount' id='amount' value={amount} autoComplete='off'
          onChange={(e)=>{setAmount(e.target.value)}}
        />

        <button type='submit'>Add Transaction</button>
      </form>
    </div>
  )
}

export default AddTransaction
