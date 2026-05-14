import { useState } from "react";

function TransactionForm({ addTransaction }) {

  const [title, setTitle] =
    useState("");

  const [amount, setAmount] =
    useState("");

  const [type, setType] =
    useState("expense");

  function handleSubmit(e) {

    e.preventDefault();

    if (!title || !amount) {
      alert("Please fill all fields");
      return;
    }

    const newTransaction = {
      id: Date.now(),
      title: title,
      amount: Number(amount),
      type: type,
    };

    addTransaction(newTransaction);

    setTitle("");
    setAmount("");
    setType("expense");
  }

  return (

    <form
      className="form"
      onSubmit={handleSubmit}
    >

      <h2>Add Transaction</h2>

      <input
        type="text"
        placeholder="Enter Title"
        value={title}
        onChange={(e) =>
          setTitle(e.target.value)
        }
      />

      <input
        type="number"
        placeholder="Enter Amount"
        value={amount}
        onChange={(e) =>
          setAmount(e.target.value)
        }
      />

      <select
        value={type}
        onChange={(e) =>
          setType(e.target.value)
        }
      >

        <option value="expense">
          Expense
        </option>

        <option value="income">
          Income
        </option>

      </select>

      <button type="submit">
        Add
      </button>

    </form>
  );
}

export default TransactionForm;