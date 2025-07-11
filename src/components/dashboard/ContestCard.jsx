import Card from '../ui/Card';


const ContestCard = ({ contest }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'live':
        return 'bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-400';
      case 'upcoming':
        return 'bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-400';
      case 'ended':
        return 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300';
      default:
        return 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300';
    }
  };

  const formatTimeLeft = (timeLeft) => {
    if (!timeLeft) return '';
    return `${timeLeft}`;
  };

  return (
    <Card className="hover:shadow-md transition-shadow duration-200">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="font-semibold text-gray-900 dark:text-white">{contest.name}</h3>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(contest.status)}`}>
              {contest.status.toUpperCase()}
            </span>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{contest.description}</p>
          
          <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
            <span>⏱️ {contest.duration}</span>
            <span>👥 {contest.participants} participants</span>
            <span>🏆 {contest.difficulty}</span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="text-sm">
          {contest.status === 'live' && (
            <span className="text-red-600 dark:text-red-400 font-medium">
              ⏰ Ends in: {formatTimeLeft(contest.timeLeft)}
            </span>
          )}
          {contest.status === 'upcoming' && (
            <span className="text-blue-600 dark:text-blue-400 font-medium">
              🚀 Starts in: {formatTimeLeft(contest.timeLeft)}
            </span>
          )}
          {contest.status === 'ended' && (
            <span className="text-gray-600 dark:text-gray-400">
              ✅ Ended {contest.endedAt}
            </span>
          )}
        </div>

        <button 
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            contest.status === 'live' 
              ? 'bg-red-500 text-white hover:bg-red-600' 
              : contest.status === 'upcoming'
              ? 'bg-blue-500 text-white hover:bg-blue-600'
              : 'bg-gray-200 dark:bg-gray-600 text-gray-600 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-500'
          }`}
        >
          {contest.status === 'live' ? 'Join Now' : contest.status === 'upcoming' ? 'Register' : 'View Results'}
        </button>
      </div>
    </Card>
  );
};

export default ContestCard; 