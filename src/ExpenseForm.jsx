import React, { useState, useEffect } from "react";
import { useExpenses } from "./ExpenseContext";

const defaultData = {
  title: "",
  amount: "",
  category: "",
  date: "",
};

export default function ExpenseForm({ initialData = null, onClose = () => {} }) {
  const { addExpense, editExpense } = useExpenses();
  const [form, setForm] = useState(defaultData);

  useEffect(() => {
    if (initialData) {
      setForm(initialData);
    }
  }, [initialData]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (initialData) {
      editExpense(initialData.id, form);
      onClose();
    } else {
      addExpense(form);
      setForm(defaultData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div>
        <label>Title</label>
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          className="border p-2 w-full rounded"
        />
      </div>

      <div>
        <label>Amount</label>
        <input
          name="amount"
          type="number"
          value={form.amount}
          onChange={handleChange}
          className="border p-2 w-full rounded"
        />
      </div>

      <div>
        <label>Category</label>
        <input
          name="category"
          value={form.category}
          onChange={handleChange}
          className="border p-2 w-full rounded"
        />
      </div>

      <div>
        <label>Date</label>
        <input
          name="date"
          type="date"
          value={form.date}
          onChange={handleChange}
          className="border p-2 w-full rounded"
        />
      </div>

      <button className="bg-blue-600 text-white px-4 py-2 rounded">
        {initialData ? "Save Changes" : "Add Expense"}
      </button>
    </form>
  );
}
