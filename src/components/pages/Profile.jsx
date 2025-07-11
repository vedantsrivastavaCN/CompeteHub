import Card from '../ui/Card';
import StatsCard from '../dashboard/StatsCard';

const Profile = () => {
  // Sample user data
  const user = {
    name: 'John Student',
    email: 'john.student@college.edu',
    college: 'Tech University',
    department: 'Computer Science',
    year: '3rd Year',
    rating: 1547,
    rank: '#1,247',
    joinDate: 'January 2023',
    avatar: 'JS'
  };

  const stats = [
    {
      title: 'Problems Solved',
      value: '247',
      change: '+12 this week',
      icon: '✅',
      trend: 'up'
    },
    {
      title: 'Contests Won',
      value: '8',
      change: '+2 this month',
      icon: '🏆',
      trend: 'up'
    },
    {
      title: 'Practice Streak',
      value: '15 days',
      change: 'Personal best!',
      icon: '🔥',
      trend: 'up'
    },
    {
      title: 'Total Points',
      value: '12,450',
      change: '+340 this week',
      icon: '⭐',
      trend: 'up'
    }
  ];

  const achievements = [
    { name: 'Speed Demon', description: 'Solved 5 problems in under 30 minutes', icon: '⚡', earned: '2 days ago' },
    { name: 'Consistency King', description: 'Maintained 15-day practice streak', icon: '👑', earned: '1 week ago' },
    { name: 'First Victory', description: 'Won your first contest', icon: '🎯', earned: '2 weeks ago' },
    { name: 'Problem Solver', description: 'Solved 100 problems', icon: '💻', earned: '1 month ago' }
  ];

  const recentActivity = [
    { type: 'contest', title: 'Weekly Challenge', result: '1st Place', time: '2 hours ago' },
    { type: 'problem', title: 'Two Sum Problem', result: 'Accepted', time: '1 day ago' },
    { type: 'achievement', title: 'Speed Demon Badge', result: 'Earned', time: '2 days ago' },
    { type: 'contest', title: 'DSA Masterclass', result: '3rd Place', time: '1 week ago' }
  ];

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-8 text-white">
        <div className="flex items-center space-x-6">
          <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center border-4 border-white/30">
            <span className="text-3xl font-bold">{user.avatar}</span>
          </div>
          <div className="flex-1">
            <h1 className="text-3xl font-bold mb-2">{user.name}</h1>
            <p className="text-blue-100 mb-2">{user.email}</p>
            <div className="flex items-center space-x-6 text-sm">
              <span>🏫 {user.college}</span>
              <span>📚 {user.department}</span>
              <span>🎓 {user.year}</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold">{user.rating}</div>
            <div className="text-blue-100 text-sm">Rating</div>
            <div className="text-blue-100 text-sm mt-1">{user.rank}</div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Achievements */}
        <Card>
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Achievements</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">Your earned badges and accomplishments</p>
          </div>
          <div className="space-y-4">
            {achievements.map((achievement, index) => (
              <div key={index} className="flex items-center space-x-4 p-4 rounded-lg bg-gray-50 dark:bg-gray-700">
                <div className="text-2xl">{achievement.icon}</div>
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900 dark:text-white">{achievement.name}</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{achievement.description}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Earned {achievement.earned}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Recent Activity */}
        <Card>
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Activity</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">Your latest submissions and contest results</p>
          </div>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                <div className="flex items-center space-x-3">
                  <div className="text-lg">
                    {activity.type === 'contest' ? '🏆' : activity.type === 'problem' ? '💻' : '🏅'}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{activity.title}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{activity.time}</p>
                  </div>
                </div>
                <span className={`text-sm font-medium ${
                  activity.result.includes('1st') ? 'text-green-600 dark:text-green-400' :
                  activity.result.includes('Accepted') ? 'text-blue-600 dark:text-blue-400' :
                  activity.result.includes('Earned') ? 'text-purple-600 dark:text-purple-400' :
                  'text-gray-600 dark:text-gray-400'
                }`}>
                  {activity.result}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Additional Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Personal Information</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Member Since</span>
              <span className="text-gray-900 dark:text-white font-medium">{user.joinDate}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">College</span>
              <span className="text-gray-900 dark:text-white font-medium">{user.college}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Department</span>
              <span className="text-gray-900 dark:text-white font-medium">{user.department}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Year</span>
              <span className="text-gray-900 dark:text-white font-medium">{user.year}</span>
            </div>
          </div>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button className="w-full text-left p-3 rounded-lg border border-gray-200 dark:border-gray-600 hover:border-blue-300 dark:hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all">
              <div className="flex items-center space-x-3">
                <span className="text-xl">📊</span>
                <span className="text-gray-700 dark:text-gray-300">View Detailed Stats</span>
              </div>
            </button>
            <button className="w-full text-left p-3 rounded-lg border border-gray-200 dark:border-gray-600 hover:border-blue-300 dark:hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all">
              <div className="flex items-center space-x-3">
                <span className="text-xl">📈</span>
                <span className="text-gray-700 dark:text-gray-300">Progress Report</span>
              </div>
            </button>
            <button className="w-full text-left p-3 rounded-lg border border-gray-200 dark:border-gray-600 hover:border-blue-300 dark:hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all">
              <div className="flex items-center space-x-3">
                <span className="text-xl">🎯</span>
                <span className="text-gray-700 dark:text-gray-300">Set Goals</span>
              </div>
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Profile; 