import React from 'react';

const TaskFilters = ({ filter, setFilter }) => {
  return (
    <div className="filters">

      <label>
        <input
          type="radio"
          name="filter"
          value="all"
          checked={filter === "all"}
          onChange={(e) =>
            setFilter(e.target.value)
          }
        />

        All Tasks
      </label>

      <label>
        <input
          type="radio"
          name="filter"
          value="completed"
          checked={filter === "completed"}
          onChange={(e) =>
            setFilter(e.target.value)
          }
        />

        Completed Tasks
      </label>

    </div>
  );
};

export default TaskFilters;