import React, { useState, useRef, useEffect } from 'react';

const UserMenu: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Handle keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setIsOpen(!isOpen);
    } else if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  return (
    <div className="user-menu-container" ref={menuRef}>
      <div 
        className="user-menu-trigger" 
        onClick={() => setIsOpen(!isOpen)}
        onKeyDown={handleKeyDown}
        tabIndex={0}
        role="button"
        aria-haspopup="true"
        aria-expanded={isOpen}
        aria-label="User menu"
      >
        <div className="user-avatar">AD</div>
        <span className="user-name">Admin User</span>
        <span className="dropdown-arrow">▼</span>
      </div>
      
      {isOpen && (
        <div 
          className="user-menu-dropdown"
          role="menu"
          aria-label="User menu options"
        >
          <div className="user-menu-item" role="menuitem" tabIndex={-1}>Profile</div>
          <div className="user-menu-item" role="menuitem" tabIndex={-1}>Preferences</div>
          <div className="user-menu-item" role="menuitem" tabIndex={-1}>Settings</div>
          <div className="user-menu-divider"></div>
          <div className="user-menu-item" role="menuitem" tabIndex={-1}>Logout</div>
        </div>
      )}
    </div>
  );
};

export default UserMenu;