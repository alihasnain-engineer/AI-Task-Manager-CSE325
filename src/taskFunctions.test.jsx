import { describe, test, expect } from "vitest";
import {
  addTask,
  deleteTask,
  editTask,
  toggleComplete,
  filterTasks,
} from "./taskFunctions";

describe("Task Manager Functions", () => {
  // Sample tasks
  const tasks = [
    { id: 1, text: "Study React", completed: false },
    { id: 2, text: "Complete Assignment", completed: true },
  ];

  // ---------------- ADD TASK ----------------
  describe("addTask()", () => {
    test("should add a new task", () => {
      const updatedTasks = addTask(tasks, "Learn Jest");

      expect(updatedTasks.length).toBe(3);
      expect(updatedTasks[2].text).toBe("Learn Jest");
    });

    test("should trim spaces from task", () => {
      const updatedTasks = addTask(tasks, "   New Task   ");

      expect(updatedTasks[2].text).toBe("New Task");
    });

    test("should throw error for empty task", () => {
      expect(() => addTask(tasks, "   ")).toThrow("Task cannot be empty");
    });
  });

  // ---------------- DELETE TASK ----------------
  describe("deleteTask()", () => {
    test("should delete existing task", () => {
      const updatedTasks = deleteTask(tasks, 1);

      expect(updatedTasks.length).toBe(1);
      expect(updatedTasks[0].id).toBe(2);
    });

    test("should not change array if task ID not found", () => {
      const updatedTasks = deleteTask(tasks, 100);

      expect(updatedTasks.length).toBe(2);
    });
  });

  // ---------------- EDIT TASK ----------------
  describe("editTask()", () => {
    test("should update task text", () => {
      const updatedTasks = editTask(tasks, 1, "Study Advanced React");

      expect(updatedTasks[0].text).toBe("Study Advanced React");
    });

    test("should trim updated task text", () => {
      const updatedTasks = editTask(tasks, 1, "   Updated Task   ");

      expect(updatedTasks[0].text).toBe("Updated Task");
    });

    test("should throw error for empty updated text", () => {
      expect(() => editTask(tasks, 1, "   ")).toThrow(
        "Updated task cannot be empty",
      );
    });
  });

  // ---------------- TOGGLE COMPLETE ----------------
  describe("toggleComplete()", () => {
    test("should mark incomplete task as complete", () => {
      const updatedTasks = toggleComplete(tasks, 1);

      expect(updatedTasks[0].completed).toBe(true);
    });

    test("should mark completed task as incomplete", () => {
      const updatedTasks = toggleComplete(tasks, 2);

      expect(updatedTasks[1].completed).toBe(false);
    });
  });

  // ---------------- FILTER TASKS ----------------
  describe("filterTasks()", () => {
    test("should return only completed tasks", () => {
      const completedTasks = filterTasks(tasks);

      expect(completedTasks.length).toBe(1);
      expect(completedTasks[0].completed).toBe(true);
    });

    test("should return empty array if no completed tasks", () => {
      const noCompletedTasks = [{ id: 1, text: "Task 1", completed: false }];

      const result = filterTasks(noCompletedTasks);

      expect(result.length).toBe(0);
    });
  });
});
