import React from 'react';
import { Star, GitFork, ExternalLink } from 'lucide-react';
import './index.css';

const RepoCard = ({ repo }) => {
  return (
    <div className="repo-card">
      <div className="repo-header">
        <h4 className="repo-name">
          <a href={repo.html_url} target="_blank" rel="noopener noreferrer">
            {repo.name}
            <ExternalLink size={14} className="link-icon" />
          </a>
        </h4>
      </div>
      
      <p className="repo-description">
        {repo.description || 'No description available for this repository.'}
      </p>
      
      <div className="repo-stats">
        {repo.language && (
          <div className="repo-stat">
            <span className="language-color"></span>
            <span className="language-text">{repo.language}</span>
          </div>
        )}
        <div className="repo-stat">
          <Star size={16} className="star-icon" />
          <span>{repo.stargazers_count}</span>
        </div>
        <div className="repo-stat">
          <GitFork size={16} className="fork-icon" />
          <span>{repo.forks_count}</span>
        </div>
      </div>
    </div>
  );
};

export default RepoCard;
