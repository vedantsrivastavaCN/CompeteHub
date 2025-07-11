import Card from '../ui/Card';

const RecentActivity = ({ activities }) => {
  const getActivityIcon = (type) => {
    switch (type) {
      case 'submission':
        return '💻';
      case 'achievement':
        return '🏆';
      case 'contest':
        return '🎯';
      case 'practice':
        return '📚';
      default:
        return '📝';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'accepted':
        return 'text-green-600 dark:text-green-400';
      case 'wrong_answer':
        return 'text-red-600 dark:text-red-400';
      case 'time_limit':
        return 'text-orange-600 dark:text-orange-400';
      case 'completed':
        return 'text-blue-600 dark:text-blue-400';
      default:
        return 'text-gray-600 dark:text-gray-400';
    }
  };

  return (
    <Card>
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Activity</h3>
        <p className="text-sm text-gray-600 dark:text-gray-400">Your latest submissions and achievements</p>
      </div>

      <div className="space-y-4">
        {activities.map((activity, index) => (
          <div key={index} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            <div className="text-lg">
              {getActivityIcon(activity.type)}
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                  {activity.title}
                </p>
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  {activity.time}
                </span>
              </div>
              
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                {activity.description}
              </p>
              
              {activity.status && (
                <div className="flex items-center mt-2">
                  <span className={`text-xs font-medium ${getStatusColor(activity.status)}`}>
                    {activity.status.replace('_', ' ').toUpperCase()}
                  </span>
                  {activity.points && (
                    <span className="ml-2 text-xs text-gray-500 dark:text-gray-400">
                      +{activity.points} points
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
        <button className="w-full text-center text-sm text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-medium">
          View All Activity
        </button>
      </div>
    </Card>
  );
};

export default RecentActivity; 