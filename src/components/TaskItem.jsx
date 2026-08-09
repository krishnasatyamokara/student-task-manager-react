import React from 'react';

const TaskItem = ({
  task,
  deleteTask,
  toggleTask
}) => {

  return (
    <div className="task">

      <label>

        <input
          type="checkbox"
          checked={task.completed}
          onChange={() =>
            toggleTask(task.id)
          }
        />

        <span
          className={
            task.completed
              ? "completed"
              : ""
          }
        >
          {task.name}
        </span>

      </label>

      <button
        onClick={() =>
          deleteTask(task.id)
        }
      >
        🗑️
      </button>

    </div>
  );
};

export default TaskItem;