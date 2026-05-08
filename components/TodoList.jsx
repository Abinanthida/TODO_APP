import React from "react";
import TodoItem from "./TodoItem";

function TodoList({ tasks, deleteTask }) {

  return (

    <div className="task-section">

      {
        tasks.length === 0 ? (

          <div className="empty">

            <h2>📭 No Tasks Yet</h2>

            <p>Add something productive today!</p>

          </div>

        ) : (

          tasks.map((task, index) => (

            <TodoItem
              key={index}
              task={task}
              index={index}
              deleteTask={deleteTask}
            />

          ))

        )
      }

    </div>

  );
}

export default TodoList;