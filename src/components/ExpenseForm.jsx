import { useState } from "react";

function ExpenseForm({ onSubmit, onClose, editingExpense }) {
  const [form, setForm] = useState({
    title: editingExpense?.title || "",
    price: editingExpense?.price || "",
    category: editingExpense?.category || "",
    date: editingExpense?.date || ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !form.title.trim() ||
      !form.price ||
      !form.category ||
      !form.date ||
      !Number.isFinite(Number(form.price)) ||
      Number(form.price) <= 0
    ) {
      alert("Please fill all fields correctly");
      return;
    }

    const success = onSubmit(form);

    if (success) {
      setForm({
        title: "",
        price: "",
        category: "",
        date: ""
      });
    }
  };

  return (
    <div className="modal-overlay">
      <form className="modal" onSubmit={handleSubmit}>
        <h2>{editingExpense ? "Edit Expense" : "Add Expense"}</h2>

        <input
          type="text"
          name="title"
          placeholder="Expense Title"
          value={form.title}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="price"
          placeholder="Expense Amount"
          min="0.01"
          step="0.01"
          value={form.price}
          onChange={handleChange}
          required
        />

        <select
          name="category"
          value={form.category}
          onChange={handleChange}
          required
        >
          <option value="">Select Category</option>
          <option value="Food">Food</option>
          <option value="Travel">Travel</option>
          <option value="Entertainment">Entertainment</option>
          <option value="Shopping">Shopping</option>
          <option value="Bills">Bills</option>
          <option value="Other">Other</option>
        </select>

        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          required
        />

        <div className="modal-actions">
          <button type="submit">
            {editingExpense ? "Update Expense" : "Add Expense"}
          </button>

          <button type="button" onClick={onClose}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default ExpenseForm;