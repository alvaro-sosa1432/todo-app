import { TodoItem } from "./TodoItem";
import { NotTodo } from "./NotTodo";

export const TodoList = ({ todos, toggleTodo }) => {
  return (
    <section className="flex justify-center">
      <div className="border-slate-500 border w-[300px] h-auto p-4 rounded-lg">
        {todos.length === 0 ? (
          <NotTodo />
        ) : (
          todos.map((todo) => (
            <TodoItem todo={todo} key={todo.id} toggleTodo={toggleTodo} />
          ))
        )}
      </div>
    </section>
  );
};
