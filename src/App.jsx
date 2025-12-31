import React from "react";
import { ExpenseProvider } from "./ExpenseContext";
import Home from "./Home";

function App() {
  return (
    <ExpenseProvider>
      <div className="wrapper">
        <div className="container">
          <h1 className="title">Expense Tracker</h1>
          <Home />
        </div>
      </div>
    </ExpenseProvider>
  );
}

export default App;
