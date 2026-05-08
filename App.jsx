import React, { useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

function App() {

  const [tasks, setTasks] = useState([]);

  function addTask(task) {

    if(task.trim() === "") return;

    setTasks([...tasks, task]);
  }

  function deleteTask(index) {

    const updatedTasks = tasks.filter((_, i) => i !== index);

    setTasks(updatedTasks);
  }

  return (

    <div className="container">

      <div className="todo-card">

        <h1 className="title">
          ✨ Dream Todo List
        </h1>

        <p className="subtitle">
          Organize your day beautifully 🚀
        </p>

        <TodoForm addTask={addTask} />

        <TodoList
          tasks={tasks}
          deleteTask={deleteTask}
        />

      </div>

    </div>

  );
}

export default App;