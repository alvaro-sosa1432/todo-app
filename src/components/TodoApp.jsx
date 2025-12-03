import { useState } from "react";
import { TodoForm } from "./TodoForm";
import { TodoList } from "./TodoList";
import toast from "react-hot-toast";

export const TodoApp = () => {
  const [todos, setTodos] = useState([]);

  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text: text,
      completed: false,
    };
    setTodos([...todos, newTodo]);
    toast.success("Tarea Agregada Correctamente");
  };

  return (
    <div>
      <div className="p-4">
        <h1 className="text-3xl">Todo App</h1>
      </div>
      <TodoForm addTodo={addTodo} />
      <TodoList todos={todos} />
    </div>
  );
};
