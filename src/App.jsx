import { useState } from "react";

function App() {
  const [sortType, setSortType] = useState("date"); //Priority
  const [sortOrder, setSortOrder] = useState("asc"); //desc
  const [tasks, setTasks] = useState([]);
  const [openSection, setOpenSection] = useState({
    taskList: false,
    tasks: true,
    completedTasks: true,
  });

  function addTask(task) {
    setTasks([...tasks, { ...task, completed: false, id: Date.now() }]);
  }

  function deleteTask(id) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  function completedTasks(id) {
    setTasks(
      tasks.map((task) => (task.id == id ? { ...task, completed: true } : task))
    );
  }

  function toogleTasks(section) {
    setOpenSection((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  }

  function sortTask(tasks) {
    return tasks.slice().sort((a, b) => {
      if (sortType === "priority") {
        const priorityOrder = { High: 1, Medium: 2, Low: 3 };
        return sortOrder === "asc"
          ? priorityOrder[a.priority] - priorityOrder[b.priority]
          : priorityOrder[b.priority] - priorityOrder[a.priority];
      } else {
        return sortOrder === "asc"
          ? new Date(a.deadLine) - new Date(b.deadLine)
          : new Date(b.deadLine) - new Date(a.deadLine);
      }
    });
  }
  function toggleSortOrder(type) {
    if (sortType === type) {
      return setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortType(type);
      setSortOrder("asc");
    }
  }

  const activeTask = sortTask(tasks.filter((task) => !task.completed));
  const completedTask = sortTask(tasks.filter((task) => task.completed));

  console.log();

  return (
    <div className="app">
      <div className="task-container">
        <h1>Task List with Priority</h1>
        <button
          className={`close-button ${openSection.taskList ? "open" : ""}`}
          onClick={() => {
            toogleTasks("taskList");
          }}
        >
          +
        </button>
        {openSection.taskList && <TaskForm addTask={addTask} />}
      </div>

      <div className="task-container">
        <h2>Tasks:</h2>
        <button
          className={`close-button ${openSection.tasks ? "open" : ""}`}
          onClick={() => {
            toogleTasks("tasks");
          }}
        >
          +
        </button>
        <div className="sort-controls">
          <button
            className={`sort-button ${sortOrder === "date" ? "active" : ""}`}
            onClick={() => toggleSortOrder("date")}
          >
            By Date{" "}
            {sortType === "date" && (sortOrder === "asc" ? "\u2191" : "\u2193")}
          </button>
          <button
            className={`sort-button ${
              sortOrder === "priority" ? "active" : ""
            }`}
            onClick={() => toggleSortOrder("priority")}
          >
            By Priority{" "}
            {sortType === "priority" &&
              (sortOrder === "asc" ? "\u2191" : "\u2193")}
          </button>
        </div>
        {openSection.tasks && (
          <TaskList
            completedTasks={completedTasks}
            deleteTask={deleteTask}
            activeTask={activeTask}
          />
        )}
      </div>

      <div className="completed-task-container">
        <h2>Completed Tasks</h2>
        <button
          className={`close-button ${openSection.completedTasks ? "open" : ""}`}
          onClick={() => {
            toogleTasks("completedTasks");
          }}
        >
          +
        </button>
        {openSection.completedTasks && (
          <TaskCompleted
            completedTask={completedTask}
            deleteTask={deleteTask}
          />
        )}
      </div>
      <Footer />
    </div>
  );
}

function TaskForm({ addTask }) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Low");
  const [deadLine, setDeadLine] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (title.trim() && deadLine) {
      addTask({ title, priority, deadLine });
      setTitle("");
      setPriority("Low");
      setDeadLine("");
    }
  }

  return (
    <form action="" className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Task title"
        required
        onChange={(e) => {
          setTitle(e.target.value);
        }}
      />
      <select
        name="Task select"
        onChange={(e) => {
          setPriority(e.target.value);
        }}
      >
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>
      <input
        type="datetime-local"
        required
        onChange={(e) => {
          setDeadLine(e.target.value);
        }}
      />
      <button type="submit">Add Task</button>
    </form>
  );
}
function TaskList({ deleteTask, activeTask, completedTasks }) {
  console.log(activeTask);
  return (
    <ul className="task-list">
      {activeTask.map((task) => {
        return (
          <TaskItem
            completedTasks={completedTasks}
            deleteTask={deleteTask}
            task={task}
            key={task.id}
          />
        );
      })}
    </ul>
  );
}
function TaskItem({ task, deleteTask, completedTasks }) {
  const { title, priority, deadLine, id, completed } = task;
  return (
    <li className={`task-item ${priority.toLowerCase()}`}>
      <div className="task-info">
        <div>
          {title}
          <strong> {priority}</strong>
        </div>
        <div className="task-deadline">
          Due: {new Date(deadLine).toLocaleString()}
        </div>
      </div>

      <div className="task-buttons">
        {!completed && (
          <button
            className="complete-button"
            onClick={() => completedTasks(id)}
          >
            Complete
          </button>
        )}

        <button className="delete-button" onClick={() => deleteTask(id)}>
          Delete
        </button>
      </div>
    </li>
  );
}
function TaskCompleted({ deleteTask, completedTask }) {
  return (
    <ul className="completed-task-list">
      {completedTask.map((task) => (
        <TaskItem task={task} key={task.id} deleteTask={deleteTask} />
      ))}
    </ul>
  );
}

function Footer() {
  return (
    <footer className="footer">
      {" "}
      Technologies and Rect concepts used: React, JSX, props, useState,
      component composition, condititonal rendering, array methods(map,filter),
      event handling.
    </footer>
  );
}
export default App;
