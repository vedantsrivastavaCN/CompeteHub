import StatsCard from './StatsCard'
import ContestCard from './ContestCard';
import RecentActivity from './RecentActivity';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();

  // Sample data for the dashboard
  const stats = [
    {
      title: 'Problems Solved',
      value: '247',
      change: '+12 this week',
      icon: '✅',
      trend: 'up'
    },
    {
      title: 'Current Rating',
      value: '1547',
      change: '+23 points',
      icon: '📈',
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
    }
  ];

  const contests = [
    {
      name: 'Weekly Coding Challenge',
      description: 'Solve 5 problems in 2 hours. Topics: Arrays, Strings, Basic Algorithms',
      status: 'live',
      duration: '2 hours',
      participants: 156,
      difficulty: 'Medium',
      timeLeft: '1h 23m'
    },
    {
      name: 'DSA Masterclass Contest',
      description: 'Advanced problems on Dynamic Programming and Graph Algorithms',
      status: 'upcoming',
      duration: '3 hours',
      participants: 89,
      difficulty: 'Hard',
      timeLeft: '2d 5h'
    },
    {
      name: 'Beginner Friendly Contest',
      description: 'Perfect for first-time participants. Basic programming concepts',
      status: 'ended',
      duration: '1.5 hours',
      participants: 234,
      difficulty: 'Easy',
      endedAt: '2 days ago'
    }
  ];

  const activities = [
    {
      type: 'submission',
      title: 'Two Sum Problem',
      description: 'Successfully solved the classic two sum problem',
      status: 'accepted',
      points: 10,
      time: '2 hours ago'
    },
    {
      type: 'achievement',
      title: 'Speed Demon Badge',
      description: 'Solved 5 problems in under 30 minutes',
      status: 'completed',
      points: 50,
      time: '1 day ago'
    },
    {
      type: 'contest',
      title: 'Weekly Challenge',
      description: 'Participated in the weekly coding challenge',
      status: 'completed',
      points: 25,
      time: '3 days ago'
    },
    {
      type: 'submission',
      title: 'Binary Tree Traversal',
      description: 'Attempted advanced tree traversal problem',
      status: 'wrong_answer',
      points: 0,
      time: '1 week ago'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-6 text-white">
        <h1 className="text-2xl font-bold mb-2">Welcome back, John! 👋</h1>
        <p className="text-blue-100">Ready to tackle today's coding challenges?</p>
        <div className="mt-4 flex space-x-3">
          <button className="bg-white text-blue-600 px-4 py-2 rounded-lg font-medium hover:bg-blue-50 transition-colors">
            🚀 Start Practice
          </button>
          <button className="border border-white text-white px-4 py-2 rounded-lg font-medium hover:bg-white hover:text-blue-600 transition-colors">
            📚 View Problems
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Contests Section */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Active Contests</h2>
            <button className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-medium text-sm">
              View All →
            </button>
          </div>
          <div className="space-y-4">
            {contests.map((contest, index) => (
              <ContestCard key={index} contest={contest} />
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div>
          <RecentActivity activities={activities} />
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button 
            onClick={() => navigate('/quiz')}
            className="flex flex-col items-center p-4 rounded-lg border border-gray-200 dark:border-gray-600 hover:border-blue-300 dark:hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all"
          >
            <span className="text-2xl mb-2">📝</span>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Quiz Practice</span>
          </button>
          <button className="flex flex-col items-center p-4 rounded-lg border border-gray-200 dark:border-gray-600 hover:border-blue-300 dark:hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all">
            <span className="text-2xl mb-2">💻</span>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Practice</span>
          </button>
          <button className="flex flex-col items-center p-4 rounded-lg border border-gray-200 dark:border-gray-600 hover:border-blue-300 dark:hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all">
            <span className="text-2xl mb-2">🏆</span>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Contests</span>
          </button>
          <button className="flex flex-col items-center p-4 rounded-lg border border-gray-200 dark:border-gray-600 hover:border-blue-300 dark:hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all">
            <span className="text-2xl mb-2">📚</span>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Learn</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard; 