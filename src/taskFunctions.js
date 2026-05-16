export const addTask = (tasks, taskText) => {
  const trimmedTask = taskText.trim();

  if (!trimmedTask) {
    throw new Error("Task cannot be empty");
  }

  const newTask = {
    id: Date.now(),
    text: trimmedTask,
    completed: false,
  };

  return [...tasks, newTask];
};

export const deleteTask = (tasks, id) => {
  return tasks.filter((task) => task.id !== id);
};

export const editTask = (tasks, id, newText) => {
  const trimmedText = newText.trim();

  if (!trimmedText) {
    throw new Error("Updated task cannot be empty");
  }

  return tasks.map((task) =>
    task.id === id ? { ...task, text: trimmedText } : task,
  );
};

export const toggleComplete = (tasks, id) => {
  return tasks.map((task) =>
    task.id === id ? { ...task, completed: !task.completed } : task,
  );
};

export const filterTasks = (tasks) => {
  return tasks.filter((task) => task.completed);
};
