"use client";
import { shallow } from "zustand/shallow";
import { useStore } from "../store";
import Task from "./Task";

const Column = ({ state }) => {
  
  const allTasks = useStore((store) => store.tasks);
  const tasks = allTasks.filter((task) => task.state === state);
  const addTask = useStore((store) => store.addTask)

  return (
    <div className="border w-200 mr-10 ">
      <div className="flex text-white bg-gray-600 px-2 justify-between items-center">
        <p className=" p-2">{state}</p>
        <button 
        onClick={()=> addTask('asdffgh'+state, state)}
        className="p-2 my-2 rounded-md bg-green-500 hover:bg-green-700">Add</button>
      </div>

      {tasks.map((task, index) => (
        <Task title={task.title} key={index} />
      ))}
    </div>
  );
};

export default Column;
