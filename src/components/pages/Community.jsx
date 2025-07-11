import { useState } from 'react';

const Community = () => {
  const [activeTab, setActiveTab] = useState('discussions');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Mock data for discussions
  const discussions = [
    {
      id: 1,
      title: "Best approach for solving dynamic programming problems?",
      author: "Alex Chen",
      avatar: "AC",
      category: "algorithms",
      replies: 24,
      views: 156,
      lastActivity: "2 hours ago",
      isPinned: true,
      tags: ["dp", "algorithms", "help"]
    },
    {
      id: 2,
      title: "Weekly contest discussion - Problems 1-4 solutions",
      author: "Sarah Kim",
      avatar: "SK",
      category: "contests",
      replies: 18,
      views: 89,
      lastActivity: "4 hours ago",
      isPinned: false,
      tags: ["contest", "solutions", "discussion"]
    },
    {
      id: 3,
      title: "Tips for improving time complexity in graph problems",
      author: "Mike Johnson",
      avatar: "MJ",
      category: "algorithms",
      replies: 12,
      views: 67,
      lastActivity: "6 hours ago",
      isPinned: false,
      tags: ["graphs", "optimization", "tips"]
    },
    {
      id: 4,
      title: "New feature request: Dark mode for code editor",
      author: "Emma Wilson",
      avatar: "EW",
      category: "feedback",
      replies: 31,
      views: 203,
      lastActivity: "1 day ago",
      isPinned: false,
      tags: ["feature", "ui", "request"]
    },
    {
      id: 5,
      title: "Study group for upcoming ICPC regionals",
      author: "David Lee",
      avatar: "DL",
      category: "study-groups",
      replies: 8,
      views: 45,
      lastActivity: "2 days ago",
      isPinned: false,
      tags: ["icpc", "study-group", "competitive"]
    }
  ];

  // Mock data for recent activities
  const recentActivities = [
    { user: "Alex Chen", action: "solved", problem: "Two Sum", time: "5 min ago" },
    { user: "Sarah Kim", action: "joined", contest: "Weekly Contest #156", time: "12 min ago" },
    { user: "Mike Johnson", action: "achieved", achievement: "Speed Demon", time: "18 min ago" },
    { user: "Emma Wilson", action: "posted", post: "New discussion about DP", time: "25 min ago" },
    { user: "David Lee", action: "solved", problem: "Binary Tree Traversal", time: "32 min ago" }
  ];

  const categories = [
    { id: 'all', name: 'All Topics', count: 156 },
    { id: 'algorithms', name: 'Algorithms', count: 45 },
    { id: 'contests', name: 'Contests', count: 23 },
    { id: 'feedback', name: 'Feedback', count: 18 },
    { id: 'study-groups', name: 'Study Groups', count: 12 },
    { id: 'general', name: 'General', count: 58 }
  ];

  const getCategoryColor = (category) => {
    const colors = {
      algorithms: 'bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-400',
      contests: 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-400',
      feedback: 'bg-purple-100 dark:bg-purple-900/20 text-purple-800 dark:text-purple-400',
      'study-groups': 'bg-orange-100 dark:bg-orange-900/20 text-orange-800 dark:text-orange-400',
      general: 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300'
    };
    return colors[category] || colors.general;
  };

  const getActionColor = (action) => {
    const colors = {
      solved: 'text-green-600 dark:text-green-400',
      joined: 'text-blue-600 dark:text-blue-400',
      achieved: 'text-yellow-600 dark:text-yellow-400',
      posted: 'text-purple-600 dark:text-purple-400'
    };
    return colors[action] || 'text-gray-600 dark:text-gray-400';
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Community</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Connect, learn, and grow with fellow coders</p>
        </div>
        
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors">
          Start Discussion
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
          <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">1,247</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Active Members</div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
          <div className="text-2xl font-bold text-green-600 dark:text-green-400">89</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Discussions Today</div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
          <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">156</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Study Groups</div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
          <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">2.3k</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Total Posts</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Tabs */}
          <div className="flex space-x-1 bg-gray-100 dark:bg-gray-700 p-1 rounded-lg">
            <button
              onClick={() => setActiveTab('discussions')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'discussions'
                  ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow-sm'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              Discussions
            </button>
            <button
              onClick={() => setActiveTab('trending')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'trending'
                  ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow-sm'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              Trending
            </button>
            <button
              onClick={() => setActiveTab('my-posts')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'my-posts'
                  ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow-sm'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              My Posts
            </button>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                {category.name} ({category.count})
              </button>
            ))}
          </div>

          {/* Discussions List */}
          <div className="space-y-4">
            {discussions.map((discussion) => (
              <div key={discussion.id} className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                    {discussion.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-2">
                      {discussion.isPinned && (
                        <span className="text-yellow-500 text-sm">📌</span>
                      )}
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer">
                        {discussion.title}
                      </h3>
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400 mb-3">
                      <span>by {discussion.author}</span>
                      <span>•</span>
                      <span>{discussion.lastActivity}</span>
                      <span>•</span>
                      <span>{discussion.replies} replies</span>
                      <span>•</span>
                      <span>{discussion.views} views</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex space-x-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(discussion.category)}`}>
                          {discussion.category}
                        </span>
                        {discussion.tags.map((tag, index) => (
                          <span key={index} className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded-full text-xs">
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Recent Activity */}
          <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recent Activity</h3>
            <div className="space-y-3">
              {recentActivities.map((activity, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-blue-600 rounded-full flex items-center justify-center text-white text-xs font-semibold">
                    {activity.user.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm text-gray-900 dark:text-white">
                      <span className="font-medium">{activity.user}</span>
                      <span className={`ml-1 ${getActionColor(activity.action)}`}>
                        {activity.action}
                      </span>
                      <span className="ml-1 text-gray-600 dark:text-gray-400">
                        {activity.problem || activity.contest || activity.achievement || activity.post}
                      </span>
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">{activity.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top Contributors */}
          <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Top Contributors</h3>
            <div className="space-y-3">
              {[
                { name: 'Alex Chen', posts: 45, avatar: 'AC' },
                { name: 'Sarah Kim', posts: 38, avatar: 'SK' },
                { name: 'Mike Johnson', posts: 32, avatar: 'MJ' },
                { name: 'Emma Wilson', posts: 28, avatar: 'EW' },
                { name: 'David Lee', posts: 25, avatar: 'DL' }
              ].map((contributor, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-xs font-semibold">
                    {contributor.avatar}
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-gray-900 dark:text-white">{contributor.name}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">{contributor.posts} posts</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <button className="w-full text-left p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                <div className="text-sm font-medium text-gray-900 dark:text-white">Create Study Group</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">Organize with peers</div>
              </button>
              <button className="w-full text-left p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                <div className="text-sm font-medium text-gray-900 dark:text-white">Ask Question</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">Get help from community</div>
              </button>
              <button className="w-full text-left p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                <div className="text-sm font-medium text-gray-900 dark:text-white">Share Solution</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">Help others learn</div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Community; 