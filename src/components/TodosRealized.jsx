export const TodoRealized = ({ todos }) => {
  return (
    <div className={` ${todos.length === 0 && "hidden"} text-zinc-600`}>
      <p className="  py-2 ">Cantidad de Todos: {todos.length}</p>
    </div>
  );
};
