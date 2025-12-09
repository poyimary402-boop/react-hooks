import React, { useContext } from 'react';
import TaskForm from './TaskForm';
import useTasks from './useTasks';
import { ThemeContext } from './ThemeContext';
import './App.css';

function App() {
  const { tasks, addTask, toggleTask, deleteTask } = useTasks();
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div className="app-container">
      <header>
        <h1>Task Manager</h1>
        <button onClick={toggleTheme} className="theme-btn">
          Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
        </button>
      </header>

      <TaskForm onAddTask={addTask} />

      <h2>Your Tasks</h2>

      {tasks.length === 0 && <p>No tasks yet. Add one above!</p>}

      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task.id} className={`task-item ${task.done ? 'done' : ''}`}>            
            <div>
              <strong>{task.title}</strong>  
              <span className={`priority-tag ${task.priority.toLowerCase()}`}>
                {task.priority}
              </span>
            </div>

            {task.description && <p>{task.description}</p>}

            <div className="task-buttons">
              <button onClick={() => toggleTask(task.id)}>
                {task.done ? 'Undo' : 'Done'}
              </button>

              <button onClick={() => deleteTask(task.id)} className="delete-btn">
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
