# 🎓 Student Task Manager

A responsive task management application built with React to practice and demonstrate core React concepts.

## 🌐 Live Demo

🚀 **[View Live Demo](https://student-task-manager-react-five.vercel.app/)**

## 📸 About the Project

Student Task Manager allows users to create and manage their daily tasks.

Users can add tasks, mark them as completed, delete tasks, and filter tasks based on their completion status. Tasks are also saved in the browser using `localStorage`, so they remain available after refreshing the page.

## ✨ Features

- ➕ Add new tasks
- ✅ Mark tasks as completed
- 🔄 Mark completed tasks as incomplete
- 🗑️ Delete tasks
- 🔍 Filter all tasks and completed tasks
- 📊 Display total task count
- 📈 Display completed task count
- 💾 Save tasks using `localStorage`
- 📱 Responsive design

## 🧠 React Concepts Practiced

- JSX
- Functional Components
- Props
- `useState`
- `useEffect`
- State Management
- Event Handling
- Forms
- Controlled Components
- Conditional Rendering
- Lists and Keys
- Array `map()`
- Array `filter()`
- Objects in State
- Updating Objects inside Arrays
- `localStorage`

## 🛠️ Technologies Used

- React
- JavaScript
- HTML
- CSS
- Vite

## 📁 Project Structure

```text
student-task-manager-react/
│
├── src/
│   ├── components/
│   │   ├── TaskForm.jsx
│   │   ├── TaskStats.jsx
│   │   ├── TaskFilters.jsx
│   │   ├── TaskList.jsx
│   │   └── TaskItem.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
│
├── public/
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
