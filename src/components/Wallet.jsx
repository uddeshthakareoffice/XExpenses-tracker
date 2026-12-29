import { FaWallet } from "react-icons/fa";

function Wallet({ balance, onAddIncome, onAddExpense }) {
  return (
    <div className="wallet">
      <div className="wallet-card">
        <FaWallet size={30} />
        <h2>Wallet Balance: ${balance.toFixed(2)}</h2>

        <button type="button" onClick={onAddIncome}>
          + Add Income
        </button>
      </div>

      <div className="wallet-card">
        <h2>Expenses</h2>
        <button type="button" onClick={onAddExpense}>
          + Add Expense
        </button>
      </div>
    </div>
  );
}

export default Wallet;