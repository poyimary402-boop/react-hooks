import React, { useState } from 'react';

/**
 * TaskForm Component
 *
 * This component handles:
 * - Controlled inputs for title, description, and priority
 * - Form validation
 * - Preparing the task object structure
 * - Sending the new task to the parent (App.jsx) via onAddTask
 */
function TaskForm({ onAddTask }) {
  // Local states for form fields
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('Medium');

  // Handles field validation errors
  const [errors, setErrors] = useState({});

  // ----------------------------------
  // VALIDATION LOGIC
  // ----------------------------------
  const validateForm = () => {
    const newErrors = {};

    if (!title.trim()) {
      newErrors.title = 'Task title cannot be empty.';
    }

    if (title.length > 40) {
      newErrors.title = 'Title cannot exceed 40 characters.';
    }

    if (description.length > 200) {
      newErrors.description = 'Description cannot exceed 200 characters.';
    }

    return newErrors;
  };

  // ----------------------------------
  // ON SUBMIT
  // ----------------------------------
  const handleSubmit = (e) => {
    e.preventDefault();

    // Step 1: Validate user inputs
    const formErrors = validateForm();
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }

    // Step 2: Build the new task object
    const newTask = {
      id: crypto.randomUUID(), // safer unique ID
      title: title.trim(),
      description: description.trim(),
      priority,
      done: false,
      createdAt: new Date().toISOString(), // useful metadata
    };

    // Step 3: Send task object to the parent (App.jsx)
    onAddTask(newTask);

    // Step 4: Reset form
    setTitle('');
    setDescription('');
    setPriority('Medium');
    setErrors({});
  };

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <h2>Create a New Task</h2>

      {/* TITLE FIELD */}
      <label>Task Title *</label>
      <input
        type="text"
        placeholder="e.g. Wash the car"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      {errors.title && <p className="error">{errors.title}</p>}

      {/* DESCRIPTION FIELD */}
      <label>Task Description</label>
      <textarea
        placeholder="Optional: describe what needs to be done"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      {errors.description && <p className="error">{errors.description}</p>}

      {/* PRIORITY FIELD */}
      <label>Priority Level</label>
      <select value={priority} onChange={(e) => setPriority(e.target.value)}>
        <option>High</option>
        <option>Medium</option>
        <option>Low</option>
      </select>

      <button type="submit">Add Task</button>
    </form>
  );
}

export default TaskForm;
