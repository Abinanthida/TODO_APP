import React from "react";

function TodoItem({ task, index, deleteTask }) {

  return (

    <div className="task-card">

      <div className="task-left">

        <span className="task-number">
          {index + 1}
        </span>

        <p>{task}</p>

      </div>

      <button
        className="delete-btn"
        onClick={() => deleteTask(index)}
      >
        Delete
      </button>

    </div>

  );
}

export default TodoItem;