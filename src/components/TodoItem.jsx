import { Icon } from "@iconify/react";

export const TodoItem = ({ todo, toggleTodo }) => {
  return (
    <div className=" text-zinc-900 flex gap-2   ">
      <h2
        className={`${
          todo.completed
            ? "line-through decoration-zinc-600 text-zinc-600 font-bold "
            : "font-semibold"
        } flex-1 bg-white flex items-center rounded-lg p-2 my-1`}
      >
        {todo.text}
        {todo.complete && (
          <Icon
            className="text-zinc-900"
            icon="ic:twotone-check"
            width="24"
            height="24"
          />
        )}
      </h2>
      <button onClick={() => toggleTodo(todo.id)}>
        {
          <Icon
            className="cursor-pointer bg-white p-2 my-1 text-zinc-900 rounded-lg "
            icon="ep:finished"
            width="40"
            height="40"
          />
        }
      </button>
    </div>
  );
};
