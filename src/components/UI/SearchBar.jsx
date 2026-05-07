import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';

const SearchBar = () => {
  const [input, setInput] = useState('');
  const { setSelectedCity, setLoading, fetchWeatherData } = useAppContext();
  
  const handleSearch = async (e) => {
    e.preventDefault();
    if (input.trim()) {
      setSelectedCity(input);
      setLoading(true);
      await fetchWeatherData(input);
      setInput('');
    }
  };
  
  return (
    <form onSubmit={handleSearch} className="flex gap-2">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Search city (e.g., Berlin, Tokyo)..."
        className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-eco-primary dark:bg-gray-800 dark:border-gray-600"
      />
      <button
        type="submit"
        className="px-6 py-2 bg-eco-primary text-white rounded-lg hover:bg-eco-secondary transition-colors"
      >
        Search
      </button>
    </form>
  );
};

export default SearchBar;