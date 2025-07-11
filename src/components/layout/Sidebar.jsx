import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [activeItem, setActiveItem] = useState(() => {
    // Set active based on current path
    const path = location.pathname;
    if (path === '/dashboard') return 'dashboard';
    if (path === '/profile') return 'profile';
    if (path === '/contests') return 'contests';
    if (path === '/leaderboard') return 'leaderboard';
    if (path === '/community') return 'community';
    if (path === '/practice') return 'practice';
    return 'dashboard';
  });

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊', path: '/dashboard' },
    { id: 'contests', label: 'Contests', icon: '🏆', path: '/contests' },
    { id: 'leaderboard', label: 'Leaderboard', icon: '📈', path: '/leaderboard' },
    { id: 'practice', label: 'Practice', icon: '📚', path: '/practice' },
    { id: 'community', label: 'Community', icon: '👥', path: '/community' },
    { id: 'profile', label: 'Profile', icon: '👤', path: '/profile' },
  ];

  const handleItemClick = (itemId, path) => {
    setActiveItem(itemId);
    navigate(path);
  };

  return (
    <div className="w-64 bg-white dark:bg-gray-800 shadow-lg border-r border-gray-200 dark:border-gray-700">
      {/* Logo */}
      <div className="p-6 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">CH</span>
          </div>
          <span className="text-xl font-bold text-gray-800 dark:text-white">CompeteHub</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => handleItemClick(item.id, item.path)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-all duration-200 ${
                  activeItem === item.id
                    ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 border-l-4 border-blue-500'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-gray-800 dark:hover:text-white'
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                <span className="font-medium">{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Bottom Section */}
      <div className="absolute bottom-0 w-64 p-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
          <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
            <span className="text-white text-sm font-semibold">JS</span>
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-800 dark:text-white">John Student</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">Rating: 1547</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar; 