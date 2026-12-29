import { useState } from "react";

function BalanceForm({ onSubmit, onClose }) {
  const [amount, setAmount] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const value = Number(amount);

    if (!amount || !Number.isFinite(value) || value <= 0) {
      alert("Please enter a valid income amount");
      return;
    }

    onSubmit(value);
    setAmount("");
  };

  return (
    <div className="modal-overlay">
      <form className="modal" onSubmit={handleSubmit}>
        <h2>Add Balance</h2>

        <input
          type="number"
          placeholder="Income Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          min="0.01"
          step="0.01"
          required
        />

        <div className="modal-actions">
          <button type="submit">Add Balance</button>
          <button type="button" onClick={onClose}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default BalanceForm;