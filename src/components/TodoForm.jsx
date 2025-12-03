import { useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
export const TodoForm = ({ addTodo }) => {
  const [inputValue, setInputValue] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      addTodo(inputValue);
      setInputValue("");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col sm:flex-row justify-center items-center m-10  w-[300px]  mx-auto "
    >
      <div className="flex flex-col sm:flex-row justify-center  items-center gap-2">
        <input
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className="border border-white rounded-lg  px-2 py-2 w-[250px] "
          type="text"
          placeholder="Agregar Tareas"
        />
        <motion.button
          className="bg-white text-zinc-900 px-2 py-2 cursor-pointer rounded-lg w-[150px] font-semibold "
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.2 }}
          type="submit"
        >
          Agregar
        </motion.button>
      </div>
    </form>
  );
};
