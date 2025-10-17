import React, { useContext } from "react";
import { ExpenseContext } from "../context/ExpenseContext.jsx";

const Summary = () => {
  const { total } = useContext(ExpenseContext);

  return (
    <div className="w-full max-w-md bg-white p-4 rounded shadow-md mt-4">
      <h2 className="text-xl font-bold">Total Expenses</h2>
      <p className="text-gray-700 text-lg">${total.toFixed(2)}</p>
    </div>
  );
};

export default Summary;
