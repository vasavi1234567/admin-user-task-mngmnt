import React, { useState } from "react";
import { saveTodos, getTodos } from "../utils/storage";
import "./UserDashboard.css";
import { FaCheck } from "react-icons/fa";

const UserDashboard = () => {
  const [todos, setTodos] = useState(getTodos());

  const onTaskComplete = (id) => {
    const updatedTodos = todos.map((task) => {
      if (task.id === id) {
        task.done = true;
      }
      return task;
    });

    setTodos(updatedTodos);
    saveTodos(updatedTodos);
  };
  return (
    <div className="user-dashboard">
      <h2>User Dashboard</h2>
      <ul>
        {todos.map((task) => (
          <li key={task.id} className="user-todos">
            <span>
              {task.name} {task.done ? <FaCheck className="check-icon" /> : ""}
            </span>
            {!task.done && (
              <button onClick={() => onTaskComplete(task.id)}>Completed</button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserDashboard;
