import React, { useState } from 'react';

const TaskForm = ({ addTask }) => {
  const [input, setInput] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    addTask(input);
    setInput("");
  }

  return (
    <div className="addTask">
      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Enter a new task..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button type="submit">
          Add Task
        </button>

      </form>
    </div>
  );
};

export default TaskForm;