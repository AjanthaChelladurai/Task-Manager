import React from "react";

const TaskItem = ({ task, moveTask, deleteTask }) => {
  return (
    <div className="bg-white p-3 rounded-lg shadow-lg border border-gray-300">
      <h3 className="font-bold text-black border-b pb-1 border-gray-300">
        {task.title}
      </h3>

      <p className="text-black text-sm mt-1 border-b pb-1 border-gray-200">
        {task.description}
      </p>

      <div className="flex justify-between mt-2">
        <select
          className="border rounded px-2 py-1"
          value={task.status}
          onChange={(e) => moveTask(task.id, e.target.value)}
        >
          <option value="todo">To Do</option>
          <option value="progress">In Progress</option>
          <option value="done">Done</option>
        </select>

        <button
          onClick={() => deleteTask(task.id)}
          className="bg-gradient-to-r from-red-500 to-red-700 text-white px-3 py-1 rounded-lg shadow hover:scale-105 transition"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
