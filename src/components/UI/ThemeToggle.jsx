import React from 'react';
import { useAppContext } from '../../context/AppContext';

const ThemeToggle = () => {
  const { darkMode, toggleDarkMode } = useAppContext();
  
  return (
    <button
      onClick={toggleDarkMode}
      className="p-2 rounded-lg bg-gray-200 dark:bg-gray-700 transition-colors"
      aria-label="Toggle theme"
    >
      {darkMode ? '☀️' : '🌙'}
    </button>
  );
};

export default ThemeToggle;