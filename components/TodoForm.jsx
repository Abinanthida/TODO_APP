import React, { useState } from "react";

function TodoForm({ addTask }) {

  const [task, setTask] = useState("");

  function handleSubmit(e) {

    e.preventDefault();

    addTask(task);

    setTask("");
  }

  return (

    <form
      className="input-section"
      onSubmit={handleSubmit}
    >

      <input
        type="text"
        placeholder="Enter your task..."
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button type="submit">
        Add Task
      </button>

    </form>

  );
}

export default TodoForm;