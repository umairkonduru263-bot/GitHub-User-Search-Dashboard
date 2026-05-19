import React, { useState, useEffect } from 'react';
import { fetchUserData, fetchUserRepos } from './services/githubApi';
import { Github, ArrowUp } from 'lucide-react';
import './App.css';

import Navbar from './components/Navbar';
import SearchBar from './components/SearchBar';
import UserCard from './components/UserCard';
import RepoCard from './components/RepoCard';
import Loader from './components/Loader';
import ErrorMessage from './components/ErrorMessage';

function App() {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');
  const [userData, setUserData] = useState(null);
  const [reposData, setReposData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearch = async (username) => {
    if (!username.trim()) {
      setError('Please enter a GitHub username to search.');
      setUserData(null);
      setReposData([]);
      return;
    }
    
    setIsLoading(true);
    setError(null);
    setUserData(null);
    setReposData([]);

    try {
      const userRes = await fetchUserData(username);
      setUserData(userRes);

      const reposRes = await fetchUserRepos(username);
      
      // Sort by stars and get top 5
      const sortedRepos = reposRes
        .filter(repo => !repo.fork)
        .sort((a, b) => b.stargazers_count - a.stargazers_count)
        .slice(0, 5);
        
      setReposData(sortedRepos);
    } catch (err) {
      if (err.response && err.response.status === 404) {
        setError('User not found 404. Please check the username and try again.');
      } else if (err.response && (err.response.status === 403 || err.response.status === 429)) {
        setError('GitHub API rate limit exceeded. Please try again later.');
      } else if (!err.response) {
        setError('Network failure. Please check your internet connection and try again.');
      } else {
        setError('An unexpected error occurred. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="app-container">
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      
      <main className="main-content">
        <SearchBar onSearch={handleSearch} />
        
        {isLoading && <Loader />}
        
        {error && !isLoading && <ErrorMessage message={error} />}
        
        {!isLoading && !error && !userData && (
          <div className="empty-state">
            <Github />
            <h2>Search GitHub Users</h2>
            <p>Enter a username to view their profile and top repositories.</p>
          </div>
        )}
        
        {!isLoading && !error && userData && (
          <div className="results-container">
            <UserCard user={userData} />
            
            {reposData.length > 0 && (
              <div className="repos-section">
                <h3 className="section-title">Top Repositories</h3>
                <div className="repos-grid">
                  {reposData.map(repo => (
                    <RepoCard key={repo.id} repo={repo} />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      <button 
        className={`scroll-top-btn ${showScrollTop ? 'visible' : ''}`} 
        onClick={scrollToTop}
        aria-label="Scroll to top"
      >
        <ArrowUp size={24} />
      </button>
    </div>
  );
}

export default App;
