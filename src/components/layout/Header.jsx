import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ThemeToggle from '../ui/ThemeToggle'
import UserDropdown from '../ui/UserDropdown';

const Header = () => {
  const [notifications] = useState(3);
  const navigate = useNavigate();

  // Sample user data
  const user = {
    name: 'John Student',
    email: 'john.student@college.edu',
    initials: 'JS',
    rating: '1547'
  };

  return (
    <header className="bg-white dark:bg-gray-900 shadow-sm border-b border-gray-200 dark:border-gray-700 px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Search Bar */}
        <div className="flex-1 max-w-md">
          <div className="relative">
            <input
              type="text"
              placeholder="Search problems, contests..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
            />
            <span className="absolute left-3 top-2.5 text-gray-400 dark:text-gray-500">🔍</span>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center space-x-4">
          {/* Quick Contest Button */}
          <button 
            onClick={() => navigate('/quiz')}
            className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-2 rounded-lg font-medium hover:shadow-lg transition-all duration-200"
          >
            🚀 Quick Practice
          </button>

          {/* Theme Toggle */}
          <ThemeToggle />

          {/* Notifications */}
          <div className="relative">
            <button className="p-2 text-gray-400 dark:text-gray-300 hover:text-gray-600 dark:hover:text-gray-100 transition-colors">
              <span className="text-xl">🔔</span>
              {notifications > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {notifications}
                </span>
              )}
            </button>
          </div>

          {/* Settings */}
          <button className="p-2 text-gray-400 dark:text-gray-300 hover:text-gray-600 dark:hover:text-gray-100 transition-colors">
            <span className="text-xl">⚙️</span>
          </button>

          {/* User Dropdown */}
          <UserDropdown user={user} />
        </div>
      </div>
    </header>
  );
};

export default Header; 