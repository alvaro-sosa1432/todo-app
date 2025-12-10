import { Icon } from "@iconify/react";
import toast from "react-hot-toast";

export const TodoItem = ({ todo, toggleTodo, deleteTodo }) => {
  const handleToggle = () => {
    if (toggleTodo) {
      const willCompleted = !todo.completed;
      toggleTodo(todo.id);

      if (willCompleted) {
        toast.success("Tarea Completada Exitosamente", {
          duration: 1000,
        });
      } else {
        toast("Asegurese de Terminar la tarea", {
          icon: "🔄",
          duration: 1000,
        });
      }
    }
  };

  const handleDelete = () => {
    if (deleteTodo) {
      deleteTodo(todo.id);
      toast.success("Tarea Borrada Exitosamente");
    }
  };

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
      <button onClick={() => handleToggle()}>
        {
          <Icon
            className="cursor-pointer bg-white p-2 my-1 text-zinc-900 rounded-lg "
            icon="ep:finished"
            width="40"
            height="40"
          />
        }
      </button>
      <button onClick={() => handleDelete()}>
        <Icon
          className="cursor-pointer bg-white p-2 my-1 text-zinc-900 rounded-lg "
          icon="iconamoon:trash-fill"
          width="40"
          height="40"
        />
      </button>
    </div>
  );
};
