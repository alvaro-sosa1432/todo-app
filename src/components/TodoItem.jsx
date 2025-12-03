export const TodoItem = ({ todo }) => {
  return (
    <div className="bg-white text-zinc-900 rounded-lg p-2 my-1 ">
      <h2>{todo.text}</h2>
    </div>
  );
};
