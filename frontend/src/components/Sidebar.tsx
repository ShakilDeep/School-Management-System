import React, { useState, useMemo, useEffect, useRef } from 'react';
import Tooltip from './Tooltip';

const Sidebar: React.FC = () => {
  const [activeItem, setActiveItem] = useState('#dashboard');
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({});
  const [searchTerm, setSearchTerm] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);
  
  const menuGroups = [
    {
      title: 'Main',
      id: 'main',
      items: [
        { id: '#dashboard', icon: '📊', label: 'Dashboard' },
        { id: '#students', icon: '👥', label: 'Students' },
        { id: '#teachers', icon: '👨‍🏫', label: 'Teachers' },
        { id: '#attendance', icon: '📋', label: 'Attendance' },
        { id: '#exams', icon: '📝', label: 'Examinations' },
        { id: '#fees', icon: '💰', label: 'Fees' },
      ]
    },
    {
      title: 'Management',
      id: 'management',
      items: [
        { id: '#academics', icon: '📚', label: 'Academics' },
        { id: '#timetable', icon: '📅', label: 'Timetable' },
        { id: '#library', icon: '📖', label: 'Library' },
        { id: '#transport', icon: '🚌', label: 'Transport' },
        { id: '#communication', icon: '💬', label: 'Communication' },
      ]
    },
    {
      title: 'Administration',
      id: 'administration',
      items: [
        { id: '#hr', icon: '👥', label: 'HR' },
        { id: '#hostel', icon: '🏠', label: 'Hostel' },
        { id: '#inventory', icon: '📦', label: 'Inventory' },
        { id: '#reports', icon: '📈', label: 'Reports' },
        { id: '#lms', icon: '🎓', label: 'LMS' },
        { id: '#ai-features', icon: '🤖', label: 'AI Features' },
      ]
    }
  ];

  // Filter menu items based on search term
  const filteredGroups = useMemo(() => {
    if (!searchTerm) return menuGroups;
    
    return menuGroups.map(group => ({
      ...group,
      items: group.items.filter(item => 
        item.label.toLowerCase().includes(searchTerm.toLowerCase())
      )
    })).filter(group => group.items.length > 0);
  }, [searchTerm]);

  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ctrl + K or Cmd + K to focus search
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleItemClick = (id: string) => {
    setActiveItem(id);
    // Scroll to section
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const toggleGroup = (groupId: string) => {
    setCollapsedGroups(prev => ({
      ...prev,
      [groupId]: !prev[groupId]
    }));
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <a href="#" className="sidebar-logo">
          <span className="logo-icon">🏫</span>
          <span className="logo-text">SchoolMS</span>
        </a>
      </div>
      <div className="sidebar-search">
        <input
          type="text"
          placeholder="Search menu..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="sidebar-search-input"
          ref={searchInputRef}
          onFocus={() => searchInputRef.current?.classList.add('sidebar-search-input-active')}
          onBlur={() => searchInputRef.current?.classList.remove('sidebar-search-input-active')}
        />
        <div className="keyboard-hint">
          <span className="hint-key">Ctrl</span> + <span className="hint-key">K</span>
        </div>
      </div>
      <div className="sidebar-nav">
        {filteredGroups.map((group) => (
          <div className="sidebar-group" key={group.id}>
            <div 
              className="sidebar-group-title"
              onClick={() => toggleGroup(group.id)}
            >
              {group.title}
              <span className={`group-toggle ${collapsedGroups[group.id] ? 'collapsed' : ''}`}>
                ▼
              </span>
            </div>
            <ul className={collapsedGroups[group.id] ? 'collapsed' : ''}>
              {group.items.map((item) => (
                <li key={item.id}>
                  <Tooltip content={item.label} position="right">
                    <a 
                      href={item.id}
                      className={activeItem === item.id ? 'active' : ''}
                      onClick={(e) => {
                        e.preventDefault();
                        handleItemClick(item.id);
                      }}
                    >
                      <span className="menu-icon">{item.icon}</span>
                      <span className="menu-label">{item.label}</span>
                    </a>
                  </Tooltip>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </aside>
  );
};

export default Sidebar;