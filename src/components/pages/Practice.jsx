import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import { asyncGetQuestions } from '../../redux/practice slice/PracticeQuestionAction';



const Practice = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(asyncGetQuestions());
  }, []);

  const {questions} =useSelector((state)=>state.question);


  
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [selectedTopic, setSelectedTopic] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');

  // Mock data for practice problems
  const problems = [
    {
      id: 1,
      title: "Two Sum",
      difficulty: "easy",
      topic: "arrays",
      status: "solved",
      acceptance: 85,
      submissions: 1250,
      timeLimit: "1s",
      memoryLimit: "256MB",
      tags: ["hash-table", "two-pointers"]
    },
    {
      id: 2,
      title: "Valid Parentheses",
      difficulty: "easy",
      topic: "stacks",
      status: "attempted",
      acceptance: 78,
      submissions: 980,
      timeLimit: "1s",
      memoryLimit: "256MB",
      tags: ["stack", "string"]
    },
    {
      id: 3,
      title: "Binary Tree Inorder Traversal",
      difficulty: "medium",
      topic: "trees",
      status: "unsolved",
      acceptance: 72,
      submissions: 756,
      timeLimit: "1s",
      memoryLimit: "256MB",
      tags: ["tree", "recursion"]
    },
    {
      id: 4,
      title: "Longest Substring Without Repeating Characters",
      difficulty: "medium",
      topic: "strings",
      status: "solved",
      acceptance: 68,
      submissions: 892,
      timeLimit: "1s",
      memoryLimit: "256MB",
      tags: ["sliding-window", "hash-table"]
    },
    {
      id: 5,
      title: "Merge k Sorted Lists",
      difficulty: "hard",
      topic: "linked-lists",
      status: "unsolved",
      acceptance: 45,
      submissions: 234,
      timeLimit: "1s",
      memoryLimit: "256MB",
      tags: ["heap", "divide-and-conquer"]
    },
    {
      id: 6,
      title: "Climbing Stairs",
      difficulty: "easy",
      topic: "dynamic-programming",
      status: "solved",
      acceptance: 82,
      submissions: 1100,
      timeLimit: "1s",
      memoryLimit: "256MB",
      tags: ["dp", "math"]
    },
    {
      id: 7,
      title: "Maximum Subarray",
      difficulty: "medium",
      topic: "arrays",
      status: "attempted",
      acceptance: 75,
      submissions: 678,
      timeLimit: "1s",
      memoryLimit: "256MB",
      tags: ["kadane", "dp"]
    },
    {
      id: 8,
      title: "Word Ladder",
      difficulty: "hard",
      topic: "graphs",
      status: "unsolved",
      acceptance: 38,
      submissions: 156,
      timeLimit: "1s",
      memoryLimit: "256MB",
      tags: ["bfs", "graph"]
    }
  ];

  // Mock data for learning paths
  const learningPaths = [
    {
      id: 1,
      title: "Arrays & Strings",
      description: "Master fundamental data structures",
      progress: 75,
      totalProblems: 20,
      completedProblems: 15,
      difficulty: "beginner",
      topics: ["arrays", "strings", "two-pointers"]
    },
    {
      id: 2,
      title: "Dynamic Programming",
      description: "Learn optimal substructure problems",
      progress: 45,
      totalProblems: 25,
      completedProblems: 11,
      difficulty: "intermediate",
      topics: ["dp", "memoization", "optimization"]
    },
    {
      id: 3,
      title: "Graph Algorithms",
      description: "Explore graph traversal and algorithms",
      progress: 20,
      totalProblems: 30,
      completedProblems: 6,
      difficulty: "advanced",
      topics: ["bfs", "dfs", "shortest-path"]
    }
  ];

  const difficulties = [
    { id: 'all', name: 'All Difficulties', count: questions.length },
    { id: 'easy', name: 'Easy', count: questions.filter(p => p.difficulty === 'easy').length },
    { id: 'medium', name: 'Medium', count: questions.filter(p => p.difficulty === 'medium').length },
    { id: 'hard', name: 'Hard', count: questions.filter(p => p.difficulty === 'hard').length }
  ];

  const topics = [
    { id: 'all', name: 'All Topics', count: questions.length },
    { id: 'arrays', name: 'Arrays', count: questions.filter(p => p.topic === 'arrays').length },
    { id: 'strings', name: 'Strings', count: questions.filter(p => p.topic === 'strings').length },
    { id: 'trees', name: 'Trees', count: questions.filter(p => p.topic === 'trees').length },
    { id: 'graphs', name: 'Graphs', count: questions.filter(p => p.topic === 'graphs').length },
    { id: 'dynamic-programming', name: 'Dynamic Programming', count: questions.filter(p => p.topic === 'dynamic-programming').length },
    { id: 'linked-lists', name: 'Linked Lists', count: questions.filter(p => p.topic === 'linked-lists').length },
    { id: 'stacks', name: 'Stacks', count: problems.filter(p => p.topic === 'stacks').length }
  ];

  const getDifficultyColor = (difficulty) => {
    const colors = {
      easy: 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-400',
      medium: 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-400',
      hard: 'bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-400'
    };
    return colors[difficulty] || colors.easy;
  };

  const getStatusColor = (status) => {
    const colors = {
      solved: 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-400',
      attempted: 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-400',
      unsolved: 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300'
    };
    return colors[status] || colors.unsolved;
  };

  const getProgressColor = (progress) => {
    if (progress >= 80) return 'bg-green-500';
    if (progress >= 60) return 'bg-yellow-500';
    if (progress >= 40) return 'bg-orange-500';
    return 'bg-red-500';
  };

  const filteredQuestions = questions.filter(problem => {
    const difficultyMatch = selectedDifficulty === 'all' || problem.difficulty === selectedDifficulty;
    const topicMatch = selectedTopic === 'all' || problem.topic === selectedTopic;
    const statusMatch = selectedStatus === 'all' || problem.status === selectedStatus;
    return difficultyMatch && topicMatch && statusMatch;
  });

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Practice</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Sharpen your skills with curated problem sets</p>
        </div>
        
        <div className="flex space-x-3">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
            Random Problem
          </button>
          <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
            Start Learning Path
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
          <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">156</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">questions Solved</div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
          <div className="text-2xl font-bold text-green-600 dark:text-green-400">89%</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Success Rate</div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
          <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">3</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Learning Paths</div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
          <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">1,247</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Total Submissions</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Filters */}
          <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">


              {/* Difficulty Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Difficulty
                </label>
                <select
                  value={selectedDifficulty}
                  onChange={(e) => setSelectedDifficulty(e.target.value)}
                  className="w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {difficulties.map((difficulty) => (
                    <option key={difficulty.id} value={difficulty.id}>
                      {difficulty.name} ({difficulty.count})
                    </option>
                  ))}
                </select>
              </div>

              {/* Topic Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Topic
                </label>
                <select
                  value={selectedTopic}
                  onChange={(e) => setSelectedTopic(e.target.value)}
                  className="w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {topics.map((topic) => (
                    <option key={topic.id} value={topic.id}>
                      {topic.name} ({topic.count})
                    </option>
                  ))}
                </select>
              </div>

              {/* Status Filter 
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Status
                </label>
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Status</option>
                  <option value="solved">Solved</option>
                  <option value="attempted">Attempted</option>
                  <option value="unsolved">Unsolved</option>
                </select>
              </div>*/}
            </div>
          </div>

          {/* Problems List */}
          <div className="space-y-4">
            {filteredQuestions.map((question) => (
              <div key={question.id} className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer">
                        {question.title}
                      </h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(question.difficulty)}`}>
                        {question.difficulty}
                      </span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(question.status)}`}>
                        {question.status}
                      </span>
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400 mb-3">
                      <span>Acceptance: {question.acceptance}%</span>
                      <span>•</span>
                      <span>{question.submissions} submissions</span>
                      <span>•</span>
                      <span>Time: {question.timeLimit}</span>
                      <span>•</span>
                      <span>Memory: {question.memoryLimit}</span>
                    </div>
                    <div className="flex space-x-2">
                      {question.tags.map((tag, index) => (
                        <span key={index} className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded-full text-xs">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="ml-4">
                    <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                      Solve
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Learning Paths */}
          <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Learning Paths</h3>
            <div className="space-y-4">
              {learningPaths.map((path) => (
                <div key={path.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-3">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-sm font-medium text-gray-900 dark:text-white">{path.title}</h4>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(path.difficulty)}`}>
                      {path.difficulty}
                    </span>
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-3">{path.description}</p>
                  <div className="mb-2">
                    <div className="flex justify-between text-xs text-gray-600 dark:text-gray-400 mb-1">
                      <span>Progress</span>
                      <span>{path.completedProblems}/{path.totalProblems}</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${getProgressColor(path.progress)}`}
                        style={{ width: `${path.progress}%` }}
                      ></div>
                    </div>
                  </div>
                  <button className="w-full bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-xs font-medium transition-colors">
                    Continue
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Your Stats</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">Easy Solved</span>
                <span className="text-sm font-medium text-gray-900 dark:text-white">45/67</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">Medium Solved</span>
                <span className="text-sm font-medium text-gray-900 dark:text-white">23/89</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">Hard Solved</span>
                <span className="text-sm font-medium text-gray-900 dark:text-white">8/34</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">Current Streak</span>
                <span className="text-sm font-medium text-green-600 dark:text-green-400">7 days</span>
              </div>
            </div>
          </div>

          {/* Recommended Problems */}
          <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recommended</h3>
            <div className="space-y-3">
              {problems.slice(0, 3).map((problem) => (
                <div key={problem.id} className="flex items-center justify-between p-2 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors">
                  <div className="flex-1">
                    <div className="text-sm font-medium text-gray-900 dark:text-white">{problem.title}</div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">{problem.topic}</div>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(problem.difficulty)}`}>
                    {problem.difficulty}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Practice; 