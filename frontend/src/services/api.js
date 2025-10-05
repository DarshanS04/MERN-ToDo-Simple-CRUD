import axios from "axios";

const API = axios.create({ baseURL: "/api/todos" });

export const getTodos = () => API.get("/");
export const addTodo = (text) => API.post("/", { text });
export const updateTodo = (id, completed) => API.put(`/${id}`, { completed });
export const deleteTodo = (id) => API.delete(`/${id}`);
