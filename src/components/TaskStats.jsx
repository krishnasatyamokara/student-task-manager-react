import React from 'react';

const TaskStats = ({ totalTasks, completedTasks }) => {
  return (
    <div className="status">

      <div className="totalTasks">
        <h3>Total Tasks</h3>
        <p>{totalTasks}</p>
      </div>

      <div className="completedTasks">
        <h3>Completed Tasks</h3>
        <p>{completedTasks}</p>
      </div>

    </div>
  );
};

export default TaskStats;