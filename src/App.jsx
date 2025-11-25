import React, { useState } from "react";
import AddTask from "./components/AddTask";
import TaskColumn from "./components/TaskColumn";

const App = () => {
  const [tasks, setTasks] = useState([]);

  const addTask = (task) => {
    setTasks([...tasks, { ...task, id: Date.now(), status: "todo" }]);
  };

  const moveTask = (id, status) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, status } : t)));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 p-6 flex flex-col items-center">
      <h1 className="text-4xl font-bold text-white drop-shadow-lg mb-6">
        Task Manager 
      </h1>

      <AddTask addTask={addTask} />

      <div className="flex gap-6 mt-6 flex-wrap justify-center">
        <TaskColumn title="To Do" tasks={tasks.filter(t => t.status === "todo")} moveTask={moveTask} deleteTask={deleteTask} />
        <TaskColumn title="In Progress" tasks={tasks.filter(t => t.status === "progress")} moveTask={moveTask} deleteTask={deleteTask} />
        <TaskColumn title="Done" tasks={tasks.filter(t => t.status === "done")} moveTask={moveTask} deleteTask={deleteTask} />
      </div>
    </div>
  );
};

export default App;
