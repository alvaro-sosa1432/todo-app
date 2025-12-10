import { TodoItem } from "./TodoItem";
import { NotTodo } from "./NotTodo";
import { useState } from "react";

export const TodoList = ({ todos, toggleTodo, deleteTodo }) => {
  const [search, setSearch] = useState("");

  const filterTodo = () => {
    todos.text.toLoweCase().includes(search.toLocaleLowerCase());
  };

  return (
    <section className="flex  justify-center ">
      <div className="border-white border w-full h-auto p-4 rounded-lg">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          type="text"
          placeholder="Ingrese Tareas a buscar"
          className={`${
            todos.length === 0 ? "hidden" : "block"
          }  border border-white w-full rounded-lg mb-2 p-2`}
        />
        {todos.length === 0 ? (
          <NotTodo />
        ) : (
          todos.map((todo) => (
            <TodoItem
              todo={todo}
              key={todo.id}
              toggleTodo={toggleTodo}
              deleteTodo={deleteTodo}
            />
          ))
        )}
      </div>
    </section>
  );
};
