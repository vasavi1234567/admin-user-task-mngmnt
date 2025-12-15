import React, { useState } from "react";
import { saveTodos, getTodos } from "../utils/storage";
import "./AdminDashboard.css";

const AdminDashboard = () => {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState(getTodos());

  const addTodo = () => {
    if (todo === "") return;
    const newTodo = {
      id: Date.now(),
      name: todo,
      done: false,
    };

    const updatedTodos = todos.concat(newTodo);
    setTodos(updatedTodos);
    saveTodos(updatedTodos);
    setTodo("");
  };
  return (
    <div className="admin-dashboard">
      <h2>Admin Dashboard</h2>
      <div className="input-and-button">
        <input value={todo} onChange={(e) => setTodo(e.target.value)} />
        <button onClick={addTodo} className="add-todo-button">
          Add Todo
        </button>
      </div>
      <ul>
        {todos.map((task) => (
          <li key={task.id}>{task.name}</li>
        ))}
      </ul>
    </div>
  );
};

export default AdminDashboard;
