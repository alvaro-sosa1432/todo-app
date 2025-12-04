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

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) => {
        if (todo.id === id) {
          const updateTodo = { ...todo, completed: !todo.completed };
          if (updateTodo) {
            toast.success("Felicidades terminaste una terea");
          }
          return updateTodo;
        }
        return todo;
      })
    );
  };
  return (
    <div className="min-h-screen  max-w-2xs sm:max-w-lg mx-auto ">
      <div className="p-4">
        <h1 className="text-3xl">Todo App</h1>
      </div>
      <TodoForm addTodo={addTodo} />
      <TodoList todos={todos} toggleTodo={toggleTodo} />
    </div>
  );
};
