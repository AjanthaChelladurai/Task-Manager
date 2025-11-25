import React, { useState } from "react";

const AddTask = ({ addTask }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    addTask({ title, description });

    setTitle("");
    setDescription("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 w-full max-w-md">
      <input
        type="text"
        placeholder="Enter task title..."
        className="px-4 py-2 rounded-lg border-2 border-white bg-white text-black shadow-md"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Enter description..."
        className="px-4 py-2 rounded-lg border-2 border-white bg-white text-black shadow-md"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button
        className="bg-gradient-to-r from-green-400 to-blue-500 text-white px-5 py-2 rounded-lg shadow-lg hover:scale-105 transition"
      >
        Add +
      </button>
    </form>
  );
};

export default AddTask;
