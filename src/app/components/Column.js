"use client";
import { shallow } from "zustand/shallow";
import { useStore } from "../store";
import Task from "./Task";
import { useState } from "react";

const Column = ({ state }) => {
  const [modal, setModal] = useState(false);
  const [text, setText] = useState("");

  const allTasks = useStore((store) => store.tasks);
  const tasks = allTasks.filter((task) => task.state === state);
  const addTask = useStore((store) => store.addTask);
  const draggedTask = useStore((store) => store.draggedTask);
  const setDraggedTask = useStore((store) => store.setDraggedTask);
  const moveTask = useStore((store) => store.moveTask);

  return (
    <div
    onDragOver={(e) => {
      e.preventDefault()
    }}
    onDrop={(e) => {
      moveTask(draggedTask, state)
      setDraggedTask(null);
    }}
    className="relative border border-white/20 w-200 rounded-lg overflow-hidden mr-10 ">
      <div className="flex text-white bg-gray-600 px-2 justify-between items-center mb-2">
        <p className=" p-2">{state}</p>
        <button
          onClick={() => setModal(!modal)}
          className="p-2 my-2 rounded-md bg-green-500 hover:bg-green-700"
        >
          {modal ? "Cancel" : "Add New"}
        </button>
      </div>
      {modal && (
        <div className="md:flex absolute z-10 mx-2 p-2  rounded-md bg-gray-600 ">
          <input
            type="text"
            placeholder="Type your task"
            onChange={(e) => setText(e.target.value)}
            value={text}
            className="p-2 mr-2 bg-white rounded-lg"
          />
          <button
            onClick={() => {
              addTask(text, state);
              setText("");
              setModal(false);
            }}
            className="bg-green-500 hover:bg-green-400 p-2 my-2 rounded-md"
          >
            Add
          </button>
        </div>
      )}

      {tasks.map((task, index) => (
        <Task title={task.title} key={index} />
      ))}
    </div>
  );
};

export default Column;
