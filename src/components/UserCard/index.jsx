import React from 'react';
import { MapPin, Users, UserPlus, BookOpen, ExternalLink, Calendar } from 'lucide-react';
import './index.css';

const UserCard = ({ user }) => {
  const joinDate = new Date(user.created_at).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <div className="user-card">
      <div className="user-header">
        <img src={user.avatar_url} alt={`${user.login}'s avatar`} className="avatar" />
        <div className="user-info-primary">
          <h2 className="name">{user.name || user.login}</h2>
          <a href={user.html_url} target="_blank" rel="noopener noreferrer" className="username">
            @{user.login} <ExternalLink size={14} />
          </a>
          <div className="join-date">
            <Calendar size={14} /> Joined {joinDate}
          </div>
        </div>
      </div>
      
      {user.bio && <p className="bio">{user.bio}</p>}
      
      {user.location && (
        <div className="location">
          <MapPin size={16} />
          <span>{user.location}</span>
        </div>
      )}
      
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon-wrapper followers">
            <Users size={20} />
          </div>
          <div className="stat-details">
            <span className="stat-value">{user.followers}</span>
            <span className="stat-label">Followers</span>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon-wrapper following">
            <UserPlus size={20} />
          </div>
          <div className="stat-details">
            <span className="stat-value">{user.following}</span>
            <span className="stat-label">Following</span>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon-wrapper repos">
            <BookOpen size={20} />
          </div>
          <div className="stat-details">
            <span className="stat-value">{user.public_repos}</span>
            <span className="stat-label">Public Repos</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserCard;
