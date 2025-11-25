import React from "react";
import TaskItem from "./TaskItem";

const TaskColumn = ({ title, tasks, moveTask, deleteTask }) => {
  return (
    <div className="bg-gradient-to-b from-purple-300 to-pink-300 p-4 rounded-xl shadow-xl w-80 text-black">
      <h2 className="text-xl font-bold text-black mb-3 text-center">
        {title}
      </h2>

      <div className="flex flex-col gap-3">
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            moveTask={moveTask}
            deleteTask={deleteTask}
          />
        ))}
      </div>
    </div>
  );
};

export default TaskColumn;
