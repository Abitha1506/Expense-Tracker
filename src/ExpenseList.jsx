import React from "react";
import { useExpenses } from "./ExpenseContext";
import ExpenseItem from "./ExpenseItem";

export default function ExpenseList({ onEdit }) {
  const { filteredExpenses } = useExpenses();
  const list = filteredExpenses();

  if (!list.length)
    return <p className="text-gray-500 text-sm">No expenses found.</p>;

  return (
    <div className="space-y-2">
      {list.map((exp) => (
        <ExpenseItem key={exp.id} expense={exp} onEdit={() => onEdit(exp)} />
      ))}
    </div>
  );
}
