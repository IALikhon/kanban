import { Trash2 } from "lucide-react";
import { useStore } from "../store";

const Task = ({ title }) => {

  const deleteTask = useStore((store) => store.deleteTask);
  const setDraggedTask = useStore((store) => store.setDraggedTask)

  return (
    <div className="bg-white space-y-2 p-2 m-1 rounded-md flex justify-between cursor-grab" draggable onDragStart={() => setDraggedTask(title)}>
      <p> {title}</p>
      <button
      onClick={() => deleteTask(title)}
      >
        <Trash2 color="red" size={16} />
      </button>
    </div>
  );
};

export default Task;
