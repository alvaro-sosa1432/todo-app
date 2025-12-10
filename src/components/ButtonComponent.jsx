import { Icon } from "@iconify/react";

export const ButtonComponent = ({ todos, handleEvent, iconType }) => {
  return (
    <button onClick={() => handleEvent()}>
      <Icon
        className={`${
          todos.length === 0 ? "hidden" : "block"
        }  cursor-pointer bg-white p-2  text-zinc-900 rounded-lg hover:font-bold hover:bg-zinc-950 hover:text-white transition-colors duration-400  `}
        icon={iconType}
        width="40"
        height="40"
      />
    </button>
  );
};
