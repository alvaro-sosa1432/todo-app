import { TodoItem } from "./TodoItem";

export const TodoList = ({ todos }) => {
  return (
    <section className="flex justify-center">
      <div className="border-slate-500 border w-[300px] h-auto p-4 rounded-lg">
        {todos.map((todo) => (
          <TodoItem todo={todo} key={todo.id} />
        ))}
      </div>
    </section>
  );
};
