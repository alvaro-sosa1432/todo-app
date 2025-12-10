import { TodoItem } from "./TodoItem";
import { NotTodo } from "./NotTodo";
import { useState } from "react";
import { TodoSearchItem } from "./TodoSearchItem";

export const TodoList = ({ todos, toggleTodo, deleteTodo }) => {
  const [search, setSearch] = useState("");

  const filteredTodos = todos.filter((todo) =>
    todo.text.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="flex  justify-center ">
      <div className="border-white border w-full h-auto p-4 rounded-lg">
        {todos.length === 0 && (
          <TodoSearchItem search={search} setSearch={setSearch} todos={todos} />
        )}
        {todos.length === 0 ? (
          <NotTodo />
        ) : (
          filteredTodos.map((todo) => (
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
