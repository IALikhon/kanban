import React from "react";

const Task = ({ title }) => {
  return (
    <div className="bg-white space-y-2 p-2 mb-2">
      <p> { title }</p>
    </div>
  );
};

export default Task;
