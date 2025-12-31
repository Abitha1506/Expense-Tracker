import React, { useState } from "react";
import ExpenseForm from "./ExpenseForm";
import ExpenseFilter from "./ExpenseFilter";
import ExpenseList from "./ExpenseList";

export default function Home() {
  const [editData, setEditData] = useState(null);

  return (
    <div className="space-y-6">
      {/* Add form */}
      <div className="bg-white p-4 rounded shadow">
        <h2 className="font-semibold text-lg mb-3">Add Expense</h2>
        <ExpenseForm />
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded shadow">
        <h2 className="font-semibold text-lg mb-3">Filters</h2>
        <ExpenseFilter />
      </div>

      {/* List */}
      <div className="bg-white p-4 rounded shadow">
        <h2 className="font-semibold text-lg mb-3">All Expenses</h2>
        <ExpenseList onEdit={(item) => setEditData(item)} />

        {editData && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
            <div className="bg-white p-4 rounded shadow w-full max-w-md">
              <h3 className="text-lg font-semibold mb-3">Edit Expense</h3>
              <ExpenseForm initialData={editData} onClose={() => setEditData(null)} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
