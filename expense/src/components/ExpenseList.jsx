import React from "react";

const ExpenseList = ({ expenses, deleteExpense }) => {
  if (expenses.length === 0) return <p>No expenses yet!</p>;

  return (
    <div className="w-full max-w-md">
      {expenses.map((expense) => (
        <div
          key={expense.id}
          className="flex justify-between items-center bg-gray-100 p-2 rounded mb-2"
        >
          <div className="flex items-center gap-2">
            <span className="text-2xl">{expense.icon}</span>
            <div>
              <p className="font-semibold">{expense.description}</p>
              <p className="text-gray-600">${expense.amount}</p>
            </div>
          </div>
          <button
            onClick={() => deleteExpense(expense.id)}
            className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
};

export default ExpenseList;
