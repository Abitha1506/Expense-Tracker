import React, { createContext, useContext, useEffect, useState } from "react";
//import { v4 as uuidv4 } from "uuid";

const ExpenseContext = createContext();

export const useExpenses = () => useContext(ExpenseContext);

export const ExpenseProvider = ({ children }) => {
  // Load saved expenses OR use sample data
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem("expenses");
    return saved ? JSON.parse(saved) : [];
  });

  // Filters
  const [filters, setFilters] = useState({
    month: "All",
    category: "All",
  });

  // Save expenses to LocalStorage whenever they change
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  // Add new expense
  // const addExpense = (data) => {
  //   setExpenses((prev) => [{ id: uuidv4(), ...data }, ...prev]);
  // };

  const addExpense = (data) => {
  setExpenses((prev) => [{ id: Date.now() + Math.random(), ...data }, ...prev]);
};


  // Edit existing expense
  const editExpense = (id, updated) => {
    setExpenses((prev) =>
      prev.map((e) => (e.id === id ? { ...e, ...updated } : e))
    );
  };

  // Delete expense
  const deleteExpense = (id) => {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  };

  // Apply filters
  const filteredExpenses = () => {
    let list = [...expenses];

    // Filter by month
    if (filters.month !== "All") {
      list = list.filter((e) => {
        const m = new Date(e.date).toLocaleString("default", { month: "long" });
        return m === filters.month;
      });
    }

    // Filter by category
    if (filters.category !== "All") {
      list = list.filter((e) => e.category === filters.category);
    }

    return list;
  };

  return (
    <ExpenseContext.Provider
      value={{
        expenses,
        addExpense,
        editExpense,
        deleteExpense,
        filters,
        setFilters,
        filteredExpenses,
      }}
    >
      {children}
    </ExpenseContext.Provider>
  );
};

export default ExpenseContext;