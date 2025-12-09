import React, { createContext, useState } from 'react';

// Create global context container
export const ThemeContext = createContext();

/**
 * ThemeProvider component
 *
 * It wraps the entire app and gives:
 * - current theme (light/dark)
 * - ability to toggle theme
 */
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');

  // Switch between light/dark
  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {/* Apply theme class to the entire app */}
      <div className={`app-wrapper ${theme}-theme`}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
}
