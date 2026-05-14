import { useState, useEffect } from "react";

import Login from "./components/Login";
import Register from "./components/Register";

import Navbar from "./components/Navbar";
import SummaryCards from "./components/SummaryCards";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";

import "./App.css";

function App() {

  // Login/Register States
  const [isLoggedIn, setIsLoggedIn] =
    useState(false);

  const [showLogin, setShowLogin] =
    useState(true);

  // Transaction State + Load Local Storage
  const [transactions, setTransactions] =
    useState(() => {

      const savedTransactions =
        localStorage.getItem("transactions");

      return savedTransactions
        ? JSON.parse(savedTransactions)
        : [];
    });

  // Save Transactions to Local Storage
  useEffect(() => {

    localStorage.setItem(
      "transactions",
      JSON.stringify(transactions)
    );

  }, [transactions]);

  // Add Transaction
  function addTransaction(transaction) {

    setTransactions([
      ...transactions,
      transaction,
    ]);
  }

  // Delete Transaction
  function deleteTransaction(id) {

    const updated = transactions.filter(
      (item) => item.id !== id
    );

    setTransactions(updated);
  }

  // Income Calculation
  const income = transactions
    .filter((item) => item.type === "income")
    .reduce(
      (acc, item) => acc + item.amount,
      0
    );

  // Expense Calculation
  const expense = transactions
    .filter((item) => item.type === "expense")
    .reduce(
      (acc, item) => acc + item.amount,
      0
    );

  // Balance
  const balance = income - expense;

  // Login/Register Page
  if (!isLoggedIn) {

    return showLogin ? (

      <Login
        setIsLoggedIn={setIsLoggedIn}
        setShowLogin={setShowLogin}
      />

    ) : (

      <Register
        setShowLogin={setShowLogin}
      />

    );
  }

  // Main Dashboard
  return (
    <div>

      <button
        className="logout-btn"
        onClick={() =>
          setIsLoggedIn(false)
        }
      >
        Logout
      </button>

      <Navbar />

      <SummaryCards
        balance={balance}
        income={income}
        expense={expense}
      />

      <TransactionForm
        addTransaction={addTransaction}
      />

      <TransactionList
        transactions={transactions}
        deleteTransaction={deleteTransaction}
      />

    </div>
  );
}

export default App;