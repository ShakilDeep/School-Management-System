import React, { useState } from 'react';
import SearchBox from './SearchBox';
import UserMenu from './UserMenu';

const Header: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = () => {
    console.log('Searching for:', searchTerm);
    // In a real app, this would trigger a search
  };

  return (
    <header className="app-header">
      <div className="header-logo">
        <h1>School Management System</h1>
      </div>
      <div className="header-actions">
        <SearchBox 
          value={searchTerm}
          onChange={setSearchTerm}
          onSearch={handleSearch}
          placeholder="Search students, teachers, courses..."
        />
        <button className="icon-button" aria-label="Notifications">
          <span className="notification-badge">3</span>
          🔔
        </button>
        <UserMenu />
      </div>
    </header>
  );
};

export default Header;