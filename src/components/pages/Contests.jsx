import { useState } from 'react';
import Card from '../ui/Card';
import ContestCard from '../dashboard/ContestCard';

const Contests = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const contests = [
    {
      name: 'Weekly Coding Challenge',
      description: 'Solve 5 problems in 2 hours. Topics: Arrays, Strings, Basic Algorithms. Perfect for beginners and intermediate coders.',
      status: 'live',
      duration: '2 hours',
      participants: 156,
      difficulty: 'Medium',
      timeLeft: '1h 23m',
      startTime: '2024-01-15 14:00',
      endTime: '2024-01-15 16:00',
      prizes: 'Top 3 winners get certificates',
      topics: ['Arrays', 'Strings', 'Basic Algorithms']
    },
    {
      name: 'DSA Masterclass Contest',
      description: 'Advanced problems on Dynamic Programming and Graph Algorithms. For experienced programmers looking to master complex algorithms.',
      status: 'upcoming',
      duration: '3 hours',
      participants: 89,
      difficulty: 'Hard',
      timeLeft: '2d 5h',
      startTime: '2024-01-18 10:00',
      endTime: '2024-01-18 13:00',
      prizes: 'Cash prizes for top 5',
      topics: ['Dynamic Programming', 'Graph Algorithms', 'Advanced DSA']
    },
    {
      name: 'Beginner Friendly Contest',
      description: 'Perfect for first-time participants. Basic programming concepts and simple problem-solving techniques.',
      status: 'ended',
      duration: '1.5 hours',
      participants: 234,
      difficulty: 'Easy',
      endedAt: '2 days ago',
      startTime: '2024-01-10 15:00',
      endTime: '2024-01-10 16:30',
      prizes: 'Participation certificates for all',
      topics: ['Basic Programming', 'Simple Algorithms', 'Problem Solving']
    },
    {
      name: 'College Championship 2024',
      description: 'Inter-college coding championship with teams from different universities. Show your college pride!',
      status: 'upcoming',
      duration: '4 hours',
      participants: 45,
      difficulty: 'Medium',
      timeLeft: '5d 12h',
      startTime: '2024-01-20 09:00',
      endTime: '2024-01-20 13:00',
      prizes: 'Trophy + Cash prizes for winning team',
      topics: ['Team Programming', 'Advanced Algorithms', 'System Design']
    },
    {
      name: 'Speed Coding Marathon',
      description: 'Fast-paced contest with quick problems. Test your speed and accuracy in this exciting marathon.',
      status: 'live',
      duration: '1 hour',
      participants: 78,
      difficulty: 'Medium',
      timeLeft: '45m',
      startTime: '2024-01-15 16:00',
      endTime: '2024-01-15 17:00',
      prizes: 'Speed badges for fastest solvers',
      topics: ['Quick Problem Solving', 'Speed Coding', 'Accuracy']
    },
    {
      name: 'Algorithm Olympics',
      description: 'Olympiad-style contest with challenging algorithmic problems. For the best of the best.',
      status: 'upcoming',
      duration: '5 hours',
      participants: 67,
      difficulty: 'Expert',
      timeLeft: '1w 2d',
      startTime: '2024-01-25 08:00',
      endTime: '2024-01-25 13:00',
      prizes: 'Olympic medals + International recognition',
      topics: ['Advanced Algorithms', 'Competitive Programming', 'Olympiad Problems']
    }
  ];

  const filters = [
    { id: 'all', label: 'All Contests', count: contests.length },
    { id: 'live', label: 'Live', count: contests.filter(c => c.status === 'live').length },
    { id: 'upcoming', label: 'Upcoming', count: contests.filter(c => c.status === 'upcoming').length },
    { id: 'ended', label: 'Ended', count: contests.filter(c => c.status === 'ended').length }
  ];

  const filteredContests = activeFilter === 'all' 
    ? contests 
    : contests.filter(contest => contest.status === activeFilter);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Contests</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Participate in coding challenges and compete with others</p>
        </div>
        <button className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:shadow-lg transition-all duration-200">
          🏆 Create Contest
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="text-center">
          <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{contests.filter(c => c.status === 'live').length}</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Live Contests</div>
        </Card>
        <Card className="text-center">
          <div className="text-2xl font-bold text-green-600 dark:text-green-400">{contests.filter(c => c.status === 'upcoming').length}</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Upcoming</div>
        </Card>
        <Card className="text-center">
          <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">{contests.reduce((sum, c) => sum + c.participants, 0)}</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Total Participants</div>
        </Card>
        <Card className="text-center">
          <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">8</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Contests Won</div>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <div className="flex items-center space-x-4">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Filter by:</span>
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeFilter === filter.id
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              {filter.label} ({filter.count})
            </button>
          ))}
        </div>
      </Card>

      {/* Contests Grid */}
      <div className="space-y-6">
        {filteredContests.map((contest, index) => (
          <Card key={index} className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white">{contest.name}</h3>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    contest.status === 'live' ? 'bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-400' :
                    contest.status === 'upcoming' ? 'bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-400' :
                    'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300'
                  }`}>
                    {contest.status.toUpperCase()}
                  </span>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    contest.difficulty === 'Easy' ? 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-400' :
                    contest.difficulty === 'Medium' ? 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-400' :
                    contest.difficulty === 'Hard' ? 'bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-400' :
                    'bg-purple-100 dark:bg-purple-900/20 text-purple-800 dark:text-purple-400'
                  }`}>
                    {contest.difficulty}
                  </span>
                </div>
                
                <p className="text-gray-600 dark:text-gray-400 mb-4">{contest.description}</p>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <span className="text-gray-500 dark:text-gray-400">⏱️ Duration:</span>
                    <span className="ml-1 text-gray-900 dark:text-white font-medium">{contest.duration}</span>
                  </div>
                  <div>
                    <span className="text-gray-500 dark:text-gray-400">👥 Participants:</span>
                    <span className="ml-1 text-gray-900 dark:text-white font-medium">{contest.participants}</span>
                  </div>
                  <div>
                    <span className="text-gray-500 dark:text-gray-400">🏆 Prizes:</span>
                    <span className="ml-1 text-gray-900 dark:text-white font-medium">{contest.prizes}</span>
                  </div>
                  <div>
                    <span className="text-gray-500 dark:text-gray-400">📅 Start:</span>
                    <span className="ml-1 text-gray-900 dark:text-white font-medium">{contest.startTime}</span>
                  </div>
                </div>

                {/* Topics */}
                <div className="mt-4">
                  <span className="text-sm text-gray-500 dark:text-gray-400">Topics: </span>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {contest.topics.map((topic, idx) => (
                      <span key={idx} className="px-2 py-1 bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-400 text-xs rounded">
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
              <div className="text-sm">
                {contest.status === 'live' && (
                  <span className="text-red-600 dark:text-red-400 font-medium">
                    ⏰ Ends in: {contest.timeLeft}
                  </span>
                )}
                {contest.status === 'upcoming' && (
                  <span className="text-blue-600 dark:text-blue-400 font-medium">
                    🚀 Starts in: {contest.timeLeft}
                  </span>
                )}
                {contest.status === 'ended' && (
                  <span className="text-gray-600 dark:text-gray-400">
                    ✅ Ended {contest.endedAt}
                  </span>
                )}
              </div>

              <div className="flex space-x-3">
                <button className="px-4 py-2 text-sm border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                  📋 Details
                </button>
                <button className={`px-4 py-2 text-sm rounded-lg font-medium transition-colors ${
                  contest.status === 'live' 
                    ? 'bg-red-500 text-white hover:bg-red-600' 
                    : contest.status === 'upcoming'
                    ? 'bg-blue-500 text-white hover:bg-blue-600'
                    : 'bg-gray-200 dark:bg-gray-600 text-gray-600 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-500'
                }`}>
                  {contest.status === 'live' ? 'Join Now' : contest.status === 'upcoming' ? 'Register' : 'View Results'}
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {filteredContests.length === 0 && (
        <Card className="text-center py-12">
          <div className="text-6xl mb-4">🏆</div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No contests found</h3>
          <p className="text-gray-600 dark:text-gray-400">Try adjusting your filters or check back later for new contests.</p>
        </Card>
      )}
    </div>
  );
};

export default Contests; 