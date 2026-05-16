import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [taskInput, setTaskInput] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [filterCompleted, setFilterCompleted] = useState(false);

  // Load tasks from LocalStorage
  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks"));

    if (savedTasks) {
      setTasks(savedTasks);
    }
  }, []);

  // Save tasks to LocalStorage
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Add Task
  const addTask = () => {
    const trimmedTask = taskInput.trim();

    // Prevent empty task submission
    if (!trimmedTask) {
      alert("Task cannot be empty.");
      return;
    }

    // Create new task object
    const newTask = {
      id: Date.now(),
      text: trimmedTask,
      completed: false,
    };

    try {
      // Update task list safely
      setTasks((prevTasks) => [...prevTasks, newTask]);

      // Clear input field
      setTaskInput("");
    } catch (error) {
      console.error("Error adding task:", error);
      alert("Something went wrong while adding the task.");
    }
  };
  // Delete Task
  const deleteTask = (id) => {
    const updatedTasks = tasks.filter((task) => task.id !== id);
    setTasks(updatedTasks);
  };

  // Toggle Complete
  const toggleComplete = (id) => {
    const updatedTasks = tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task,
    );

    setTasks(updatedTasks);
  };

  // Edit Task
  const editTask = (id, text) => {
    setTaskInput(text);
    setEditingId(id);
  };

  // Update Task
  const updateTask = () => {
    const updatedTasks = tasks.map((task) =>
      task.id === editingId ? { ...task, text: taskInput } : task,
    );

    setTasks(updatedTasks);
    setTaskInput("");
    setEditingId(null);
  };

  // Filter Tasks
  const displayedTasks = filterCompleted
    ? tasks.filter((task) => task.completed)
    : tasks;

  return (
    <div className="container">
      <h1>Task Manager</h1>

      <div className="input-section">
        <input
          type="text"
          placeholder="Enter task..."
          value={taskInput}
          onChange={(e) => setTaskInput(e.target.value)}
        />

        {editingId ? (
          <button onClick={updateTask}>Update</button>
        ) : (
          <button onClick={addTask}>Add</button>
        )}
      </div>

      <div className="filter-section">
        <button onClick={() => setFilterCompleted(!filterCompleted)}>
          {filterCompleted ? "Show All Tasks" : "Show Completed"}
        </button>
      </div>

      <ul className="task-list">
        {displayedTasks.map((task) => (
          <li key={task.id} className={task.completed ? "completed" : ""}>
            <span>{task.text}</span>

            <div className="buttons">
              <button onClick={() => toggleComplete(task.id)}>
                {task.completed ? "Undo" : "Complete"}
              </button>

              <button onClick={() => editTask(task.id, task.text)}>Edit</button>

              <button onClick={() => deleteTask(task.id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
