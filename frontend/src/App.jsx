import React, { useEffect, useState } from "react";
import { getTodos, addTodo, updateTodo, deleteTodo } from "./services/api";

function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");

  useEffect(() => {
    getTodos().then(res => setTodos(res.data));
  }, []);

  const handleAdd = async () => {
    if (!text.trim()) return;
    const res = await addTodo(text);
    setTodos([...todos, res.data]);
    setText("");
  };

  const handleToggle = async (id, completed) => {
    const res = await updateTodo(id, !completed);
    setTodos(todos.map(t => t._id === id ? res.data : t));
  };

  const handleDelete = async (id) => {
    await deleteTodo(id);
    setTodos(todos.filter(t => t._id !== id));
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h1>✅ MERN To-Do (Vite + React)</h1>
      <input
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Add a task..."
      />
      <button onClick={handleAdd}>Add</button>

      <ul>
        {todos.map(todo => (
          <li key={todo._id}>
            <span
              style={{ textDecoration: todo.completed ? "line-through" : "none", cursor: "pointer" }}
              onClick={() => handleToggle(todo._id, todo.completed)}
            >
              {todo.text}
            </span>
            <button onClick={() => handleDelete(todo._id)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
