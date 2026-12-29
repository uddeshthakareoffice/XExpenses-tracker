
import { useEffect, useState } from "react";
import Wallet from "./components/Wallet";
import ExpenseForm from "./components/ExpenseForm";
import BalanceForm from "./components/BalanceForm";
import ExpenseList from "./components/ExpenseList";
import ExpenseCharts from "./components/ExpenseCharts";
import "./App.css";

function App() {
  const [balance, setBalance] = useState(() => {
    const saved = localStorage.getItem("balance");
    return saved !== null ? Number(saved) : 5000;
  });

  const [expenses, setExpenses] = useState(() => {
    return JSON.parse(localStorage.getItem("expenses") || "[]");
  });

  const [showExpenseForm, setShowExpenseForm] = useState(false);
  const [showBalanceForm, setShowBalanceForm] = useState(false);
  const [editingExpense, setEditingExpense] = useState(null);

  useEffect(() => {
    localStorage.setItem("balance", balance);
  }, [balance]);

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const addBalance = (amount) => {
    setBalance(prev => prev + amount);
    setShowBalanceForm(false);
  };

  const addExpense = (expense) => {
    const amount = Number(expense.price);

    if (editingExpense) {
      const oldAmount = Number(editingExpense.price);
      const availableBalance = balance + oldAmount;

      if (amount > availableBalance) {
        alert("Insufficient wallet balance!");
        return false;
      }

      setBalance(availableBalance - amount);

      setExpenses(prev =>
        prev.map(item =>
          item.id === editingExpense.id
            ? { ...expense, id: editingExpense.id }
            : item
        )
      );
    } else {
      if (amount > balance) {
        alert("Insufficient wallet balance!");
        return false;
      }

      setBalance(prev => prev - amount);

      setExpenses(prev => [
        ...prev,
        { ...expense, id: Date.now() }
      ]);
    }

    setShowExpenseForm(false);
    setEditingExpense(null);
    return true;
  };

  const deleteExpense = (id) => {
    const expense = expenses.find(item => item.id === id);

    if (!expense) return;

    setBalance(prev => prev + Number(expense.price));
    setExpenses(prev => prev.filter(item => item.id !== id));
  };

  const editExpense = (expense) => {
    setEditingExpense(expense);
    setShowExpenseForm(true);
  };

  return (
    <div className="app">
      <h1>Expense Tracker</h1>

      <Wallet
        balance={balance}
        onAddIncome={() => setShowBalanceForm(true)}
        onAddExpense={() => {
          setEditingExpense(null);
          setShowExpenseForm(true);
        }}
      />

      <ExpenseCharts expenses={expenses} />

      <ExpenseList
        expenses={expenses}
        onEdit={editExpense}
        onDelete={deleteExpense}
      />

      {showBalanceForm && (
        <BalanceForm
          onSubmit={addBalance}
          onClose={() => setShowBalanceForm(false)}
        />
      )}

      {showExpenseForm && (
        <ExpenseForm
          onSubmit={addExpense}
          onClose={() => {
            setShowExpenseForm(false);
            setEditingExpense(null);
          }}
          editingExpense={editingExpense}
        />
      )}
    </div>
  );
}

export default App;
