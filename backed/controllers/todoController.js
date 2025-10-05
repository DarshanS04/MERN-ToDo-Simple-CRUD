const Todo = require("../models/todoModel");

// GET all todos
const getTodos = async (req, res) => {
  const todos = await Todo.find();
  res.json(todos);
};

// POST new todo
const createTodo = async (req, res) => {
  const todo = new Todo({ text: req.body.text });
  const saved = await todo.save();
  res.json(saved);
};

// PUT update todo
const updateTodo = async (req, res) => {
  const updated = await Todo.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
};

// DELETE todo
const deleteTodo = async (req, res) => {
  await Todo.findByIdAndDelete(req.params.id);
  res.json({ message: "Todo deleted" });
};

module.exports = { getTodos, createTodo, updateTodo, deleteTodo };
