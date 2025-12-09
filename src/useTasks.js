import { useState, useEffect } from 'react';

/**
 * useTasks custom hook
 *
 * Handles:
 * ✔ Loading tasks from localStorage
 * ✔ Saving tasks to localStorage
 * ✔ Providing task manipulation functions
 *
 * This makes App.jsx cleaner and separates logic.
 */
export default function useTasks() {
  const [tasks, setTasks] = useState([]);

  // -------------------------------------------------
  // Load tasks on mount (runs once)
  // -------------------------------------------------
  useEffect(() => {
    const savedTasks = localStorage.getItem('tasks');

    if (savedTasks) {
      try {
        setTasks(JSON.parse(savedTasks));
      } catch (error) {
        console.error('Failed to parse tasks:', error);
      }
    }
  }, []);

  // -------------------------------------------------
  // Save to localStorage whenever tasks change
  // -------------------------------------------------
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  // -------------------------------------------------
  // Methods to modify tasks
  // -------------------------------------------------

  // Add one task
  const addTask = (task) => {
    setTasks((prev) => [...prev, task]);
  };

  // Toggle done/undone
  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  };

  // Delete a task
  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  return {
    tasks,
    addTask,
    toggleTask,
    deleteTask,
  };
}
