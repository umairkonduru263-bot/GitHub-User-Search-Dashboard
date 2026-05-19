import React, { useState, useEffect, useRef } from 'react';
import { Search, Clock } from 'lucide-react';
import './index.css';

const SearchBar = ({ onSearch }) => {
  const [username, setUsername] = useState('');
  const [history, setHistory] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const savedHistory = localStorage.getItem('searchHistory');
    if (savedHistory) {
      setHistory(JSON.parse(savedHistory));
    }
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(username.trim());
    if (username.trim()) {
      updateHistory(username.trim());
      setShowDropdown(false);
    }
  };

  const updateHistory = (term) => {
    let newHistory = [term, ...history.filter(item => item.toLowerCase() !== term.toLowerCase())];
    newHistory = newHistory.slice(0, 5); // Keep last 5
    setHistory(newHistory);
    localStorage.setItem('searchHistory', JSON.stringify(newHistory));
  };

  const handleHistoryClick = (term) => {
    setUsername(term);
    onSearch(term);
    updateHistory(term);
    setShowDropdown(false);
  };

  const clearHistory = (e) => {
    e.stopPropagation();
    setHistory([]);
    localStorage.removeItem('searchHistory');
  };

  return (
    <div className="search-container" ref={dropdownRef}>
      <form onSubmit={handleSubmit} className="search-form">
        <Search className="search-icon" size={20} />
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          onFocus={() => setShowDropdown(true)}
          placeholder="Search GitHub Username"
          className="search-input"
        />
        <button type="submit" className="search-button">
          Search
        </button>
      </form>
      
      {showDropdown && history.length > 0 && (
        <div className="history-dropdown">
          <div className="history-header">
            <span>Recent Searches</span>
            <button type="button" onClick={clearHistory} className="clear-btn">
              Clear
            </button>
          </div>
          <ul className="history-list">
            {history.map((term, index) => (
              <li key={index} onClick={() => handleHistoryClick(term)}>
                <Clock size={16} className="history-icon" />
                <span>{term}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default SearchBar;
