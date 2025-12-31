import React from "react";
import { useExpenses } from "./ExpenseContext";

const MONTHS = [
  "All",
  "January","February","March","April","May","June",
  "July","August","September","October","November","December"
];

export default function ExpenseFilter() {
  const { filters, setFilters } = useExpenses();

  return (
    <div className="space-y-3">
      <div>
        <label>Month</label>
        <select
          value={filters.month}
          onChange={(e) =>
            setFilters((f) => ({ ...f, month: e.target.value }))
          }
          className="border p-2 w-full rounded"
        >
          {MONTHS.map((m) => (
            <option key={m}>{m}</option>
          ))}
        </select>
      </div>

      <div>
        <label>Category</label>
        <select
          value={filters.category}
          onChange={(e) =>
            setFilters((f) => ({ ...f, category: e.target.value }))
          }
          className="border p-2 w-full rounded"
        >
          <option value="All">All</option>
          <option value="Food">Food</option>
          <option value="Transport">Transport</option>
          <option value="Bills">Bills</option>
          <option value="Entertainment">Entertainment</option>
        </select>
      </div>

      <button
        onClick={() => setFilters({ month: "All", category: "All" })}
        className="px-3 py-2 bg-gray-200 rounded"
      >
        Reset Filters
      </button>
    </div>
  );
}
