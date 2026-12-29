import { FaEdit, FaTrash } from "react-icons/fa";

function ExpenseList({ expenses, onEdit, onDelete }) {
  return (
    <div className="expense-list">
      <h2>Recent Transactions</h2>

      {expenses.length === 0 ? (
        <p>No transactions available</p>
      ) : (
        expenses.map(expense => (
          <div className="expense-item" key={expense.id}>
            <div>
              <h3>{expense.title}</h3>
              <p>{expense.category} | {expense.date}</p>
            </div>

            <strong>${Number(expense.price).toFixed(2)}</strong>

            <button
              type="button"
              onClick={() => onEdit(expense)}
              aria-label="Edit expense"
            >
              <FaEdit />
            </button>

            <button
              type="button"
              onClick={() => onDelete(expense.id)}
              aria-label="Delete expense"
            >
              <FaTrash />
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default ExpenseList;