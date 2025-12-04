import { useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import toast from "react-hot-toast";
export const TodoForm = ({ addTodo }) => {
  const [inputValue, setInputValue] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      addTodo(inputValue);
      setInputValue("");
    }
    if (inputValue.length === 0) {
      toast.error("Ingrese la tarea, por favor");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col sm:flex-row justify-center items-center gap-2 m-10  mx-auto "
    >
      <div className="flex flex-col sm:flex-row justify-center  items-center gap-2 w-full  ">
        <input
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className="border border-white rounded-lg  px-2 py-2 w-full"
          type="text"
          placeholder="Agregar Tareas"
        />
      </div>
      <motion.button
        className="bg-white hover: text-zinc-900 px-2 py-2 cursor-pointer rounded-lg w-[150px] font-semibold "
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        transition={{ duration: 0.2 }}
        type="submit"
      >
        Agregar
      </motion.button>
    </form>
  );
};
