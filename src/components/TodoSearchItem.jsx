import { Icon } from "@iconify/react";
import { ButtonComponent } from "./ButtonComponent";

export const TodoSearchItem = ({ search, setSearch, todos }) => {
  const handleClear = () => {
    setSearch("");
  };
  return (
    <div className="flex gap-2 items-center justify-center mb-2 ">
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        type="text"
        placeholder="Ingrese Tareas a buscar"
        className={`${
          todos.length === 0 ? "hidden" : "block"
        }  border border-white w-full rounded-lg  p-2`}
      />
      <ButtonComponent
        handleEvent={handleClear}
        todos={todos}
        iconType={"material-symbols-light:close-rounded"}
      />
    </div>
  );
};
