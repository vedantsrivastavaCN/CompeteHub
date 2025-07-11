import { useState } from 'react';

const Leaderboard = () => {
  const [activeTab, setActiveTab] = useState('global');
  const [timeFilter, setTimeFilter] = useState('all-time');

  // Mock data for leaderboard
  const globalLeaderboard = [
    { rank: 1, name: 'Alex Chen', rating: 2456, solved: 342, contests: 28, avatar: 'AC', change: '+15' },
    { rank: 2, name: 'Sarah Kim', rating: 2389, solved: 298, contests: 25, avatar: 'SK', change: '+8' },
    { rank: 3, name: 'Mike Johnson', rating: 2312, solved: 276, contests: 22, avatar: 'MJ', change: '+12' },
    { rank: 4, name: 'Emma Wilson', rating: 2256, solved: 254, contests: 20, avatar: 'EW', change: '-5' },
    { rank: 5, name: 'David Lee', rating: 2198, solved: 231, contests: 18, avatar: 'DL', change: '+20' },
    { rank: 6, name: 'Lisa Park', rating: 2145, solved: 208, contests: 16, avatar: 'LP', change: '+3' },
    { rank: 7, name: 'Tom Brown', rating: 2092, solved: 187, contests: 15, avatar: 'TB', change: '+7' },
    { rank: 8, name: 'Anna Davis', rating: 2038, solved: 165, contests: 14, avatar: 'AD', change: '+11' },
    { rank: 9, name: 'Chris Wong', rating: 1985, solved: 143, contests: 12, avatar: 'CW', change: '-2' },
    { rank: 10, name: 'Rachel Green', rating: 1932, solved: 132, contests: 11, avatar: 'RG', change: '+6' },
  ];

  const contestLeaderboard = [
    { rank: 1, name: 'Alex Chen', score: 850, time: '1:23:45', problems: 4, avatar: 'AC' },
    { rank: 2, name: 'Sarah Kim', score: 820, time: '1:45:12', problems: 4, avatar: 'SK' },
    { rank: 3, name: 'Mike Johnson', score: 780, time: '2:01:33', problems: 3, avatar: 'MJ' },
    { rank: 4, name: 'Emma Wilson', score: 750, time: '2:15:28', problems: 3, avatar: 'EW' },
    { rank: 5, name: 'David Lee', score: 720, time: '2:30:15', problems: 3, avatar: 'DL' },
  ];

  const getRankColor = (rank) => {
    if (rank === 1) return 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-400';
    if (rank === 2) return 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300';
    if (rank === 3) return 'bg-orange-100 dark:bg-orange-900/20 text-orange-800 dark:text-orange-400';
    return 'bg-white dark:bg-gray-800';
  };

  const getChangeColor = (change) => {
    return change.startsWith('+') ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400';
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Leaderboard</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Track top performers and rankings</p>
        </div>
        
        {/* Stats Cards */}
        <div className="flex space-x-4">
          <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">2,847</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Total Participants</div>
          </div>
          <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
            <div className="text-2xl font-bold text-green-600 dark:text-green-400">156</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Active This Week</div>
          </div>
        </div>
      </div>

      {/* Tabs and Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        {/* Tabs */}
        <div className="flex space-x-1 bg-gray-100 dark:bg-gray-700 p-1 rounded-lg">
          <button
            onClick={() => setActiveTab('global')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'global'
                ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow-sm'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            Global Rankings
          </button>
          <button
            onClick={() => setActiveTab('contest')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'contest'
                ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow-sm'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            Contest Results
          </button>
        </div>

        {/* Time Filter */}
        <div className="flex items-center space-x-2">
          <label className="text-sm text-gray-600 dark:text-gray-400">Time Period:</label>
          <select
            value={timeFilter}
            onChange={(e) => setTimeFilter(e.target.value)}
            className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-md px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all-time">All Time</option>
            <option value="this-month">This Month</option>
            <option value="this-week">This Week</option>
          </select>
        </div>
      </div>

      {/* Leaderboard Table */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Rank
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  User
                </th>
                {activeTab === 'global' ? (
                  <>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Rating
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Problems Solved
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Contests
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Change
                    </th>
                  </>
                ) : (
                  <>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Score
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Time
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Problems
                    </th>
                  </>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {(activeTab === 'global' ? globalLeaderboard : contestLeaderboard).map((user, index) => (
                <tr key={user.rank} className={`${getRankColor(user.rank)} hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors`}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-sm font-semibold ${
                        user.rank === 1 ? 'bg-yellow-500 text-white' :
                        user.rank === 2 ? 'bg-gray-400 text-white' :
                        user.rank === 3 ? 'bg-orange-500 text-white' :
                        'bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300'
                      }`}>
                        {user.rank}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                        {user.avatar}
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900 dark:text-white">{user.name}</div>
                      </div>
                    </div>
                  </td>
                  {activeTab === 'global' ? (
                    <>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-semibold text-gray-900 dark:text-white">{user.rating}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900 dark:text-white">{user.solved}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900 dark:text-white">{user.contests}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className={`text-sm font-medium ${getChangeColor(user.change)}`}>
                          {user.change}
                        </div>
                      </td>
                    </>
                  ) : (
                    <>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-semibold text-gray-900 dark:text-white">{user.score}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900 dark:text-white">{user.time}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900 dark:text-white">{user.problems}</div>
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Your Ranking */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-blue-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
              JS
            </div>
            <div>
              <div className="text-sm font-medium text-gray-900 dark:text-white">Your Ranking</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Rank #156 • Rating: 1547</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm font-medium text-green-600 dark:text-green-400">+23</div>
            <div className="text-xs text-gray-600 dark:text-gray-400">This week</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Leaderboard; 