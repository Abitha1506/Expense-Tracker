import React from "react";
import { useExpenses } from "./ExpenseContext";

export default function ExpenseItem({ expense, onEdit }) {
  const { deleteExpense } = useExpenses();

  return (
    <div className="expense-item">
  <div className="expense-info">
    <div className="expense-title">{expense.title}</div>
    <div className="expense-meta">{expense.category} | {expense.date}</div>
  </div>

  <div className="expense-amount">₹{expense.amount}</div>

  <button className="btn-edit" onClick={onEdit}>Edit</button>
  <button className="btn-delete" onClick={() => deleteExpense(expense.id)}>Delete</button>
</div>

  );
}
