import React, { useState, useEffect } from "react";
import "./App.css";

function BudgetTracker() {
  const [budget, setBudget] = useState("");
  const [expenseTitle, setExpenseTitle] = useState("");
  const [expenseAmount, setExpenseAmount] = useState("");
  const [expenses, setExpenses] = useState([]);

  // Load from localStorage on mount
  useEffect(() => {
    const savedBudget = localStorage.getItem("budget");
    const savedExpenses = localStorage.getItem("expenses");
    if (savedBudget) setBudget(savedBudget);
    if (savedExpenses) setExpenses(JSON.parse(savedExpenses));
  }, []);

  // Save to localStorage on update
  useEffect(() => {
    localStorage.setItem("budget", budget);
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [budget, expenses]);

  const totalExpenses = expenses.reduce((acc, curr) => acc + curr.amount, 0);
  const remainingBalance = (budget || 0) - totalExpenses;

  const handleAddExpense = () => {
    if (!expenseTitle || !expenseAmount || expenseAmount <= 0) {
      alert("Enter valid expense details!");
      return;
    }
    const newExpense = {
      id: Date.now(),
      title: expenseTitle,
      amount: parseFloat(expenseAmount),
    };
    setExpenses([...expenses, newExpense]);
    setExpenseTitle("");
    setExpenseAmount("");
  };

  const handleDeleteExpense = (id) => {
    setExpenses(expenses.filter((exp) => exp.id !== id));
  };

  const handleReset = () => {
    setBudget("");
    setExpenses([]);
    localStorage.clear();
  };

  return (
    <div className="tracker-container">
      <h2> Budget Tracker</h2>

      {/* Budget Section */}
      <div className="section">
        <label>Set Budget:</label>
        <input
          type="number"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
        />
      </div>

      {/* Expense Form */}
      <div className="section">
        <h3>Add Expense</h3>
        <input
          type="text"
          placeholder="Expense Title"
          value={expenseTitle}
          onChange={(e) => setExpenseTitle(e.target.value)}
        />
        <input
          type="number"
          placeholder="Amount"
          value={expenseAmount}
          onChange={(e) => setExpenseAmount(e.target.value)}
        />
        <button onClick={handleAddExpense}>Add</button>
      </div>

      {/* Summary */}
      <div className="summary">
        <h3>Summary</h3>
        <p><strong>Total Budget:</strong> ₹{budget || 0}</p>
        <p><strong>Total Expenses:</strong> ₹{totalExpenses}</p>
        <p><strong>Remaining Balance:</strong> ₹{remainingBalance}</p>
      </div>

      {/* Expense History */}
      <div className="history">
        <h3>Expense History</h3>
        {expenses.length === 0 ? (
          <p>No expenses recorded.</p>
        ) : (
          <ul>
            {expenses.map((exp) => (
              <li key={exp.id}>
                {exp.title} - ₹{exp.amount}
                <button onClick={() => handleDeleteExpense(exp.id)}>❌</button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <button className="reset" onClick={handleReset}>Reset</button>
    </div>
  );
}

export default BudgetTracker;
