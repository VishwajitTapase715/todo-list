import React, { useState } from "react";
import "./App.css";

function App() {
  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");
  const [transactions, setTransactions] = useState([]);

  const addTransaction = () => {
    if (text === "" || amount === "") {
      alert("Please enter all fields");
      return;
    }

    const newTransaction = {
      id: Date.now(),
      text,
      amount: Number(amount),
    };

    setTransactions([...transactions, newTransaction]);
    setText("");
    setAmount("");
  };

  const deleteTransaction = (id) => {
    setTransactions(
      transactions.filter((transaction) => transaction.id !== id)
    );
  };

  const total = transactions.reduce(
    (acc, transaction) => acc + transaction.amount,
    0
  );

  return (
    <div className="container">
      <h1>Expense Tracker</h1>

      <h2>Total Balance: ₹{total}</h2>

      <div className="form">
        <input
          type="text"
          placeholder="Enter Description"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <input
          type="number"
          placeholder="Enter Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <button onClick={addTransaction}>Add Transaction</button>
      </div>

      <ul>
        {transactions.map((transaction) => (
          <li key={transaction.id}>
            <span>
              {transaction.text} - ₹{transaction.amount}
            </span>

            <button
              className="delete-btn"
              onClick={() => deleteTransaction(transaction.id)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;