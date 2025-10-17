import React, { useContext } from "react";
import { ExpenseContext } from "../context/ExpenseContext.jsx";

const ExpenseItem = ({ expense, onEdit }) => {
  const { deleteExpense } = useContext(ExpenseContext);

  return (
    <div className="flex justify-between items-center bg-gray-100 p-2 rounded mb-2">
      <div>
        <p className="font-semibold">{expense.description}</p>
        <p className="text-gray-600">${expense.amount}</p>
      </div>
      <div className="space-x-2">
        <button
          onClick={() => onEdit(expense)}
          className="bg-yellow-400 text-white px-2 py-1 rounded hover:bg-yellow-500"
        >
          Edit
        </button>
        <button
          onClick={() => deleteExpense(expense.id)}
          className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default ExpenseItem;
