import React, { useEffect, useState } from 'react';
import './App.css';

import TaskForm from './components/TaskForm';
import TaskStats from './components/TaskStats';
import TaskFilters from './components/TaskFilters';
import TaskList from './components/TaskList';

const App = () => {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");

  // Load tasks
  useEffect(() => {
    const savedTasks = localStorage.getItem("tasks");

    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
  }, []);

  // Save tasks
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Add task
  function addTask(input) {
    if (input.trim() === "") return;

    const newTask = {
      id: Date.now(),
      name: input,
      completed: false
    };

    setTasks([...tasks, newTask]);
  }

  // Delete task
  function deleteTask(taskId) {
    setTasks(
      tasks.filter((task) => task.id !== taskId)
    );
  }

  // Toggle task
  function toggleTask(taskId) {
    setTasks(
      tasks.map((task) => {
        if (task.id === taskId) {
          return {
            ...task,
            completed: !task.completed
          };
        }

        return task;
      })
    );
  }

  const completedCount = tasks.filter(
    (task) => task.completed
  ).length;

  const filteredTasks =
    filter === "all"
      ? tasks
      : tasks.filter((task) => task.completed);

  return (
    <div className="parent">
      <div className="child">

        <h1>🎓 Student Task Manager</h1>

        <p>
          Organize your tasks and stay productive
        </p>

        <TaskForm addTask={addTask} />

        <TaskStats
          totalTasks={tasks.length}
          completedTasks={completedCount}
        />

        <TaskFilters
          filter={filter}
          setFilter={setFilter}
        />

        <TaskList
          tasks={filteredTasks}
          deleteTask={deleteTask}
          toggleTask={toggleTask}
        />

        {filteredTasks.length === 0 && (
          <p className="empty">
            {filter === "completed"
              ? "No completed tasks yet!"
              : "No tasks yet. Add your first task!"}
          </p>
        )}

        <p className="footer">
          Keep learning, keep growing! 🚀
        </p>

      </div>
    </div>
  );
};

export default App;