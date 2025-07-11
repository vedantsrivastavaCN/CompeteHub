import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../ui/Card';

const Quiz = () => {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(600);
  const [isQuizComplete, setIsQuizComplete] = useState(false);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);

  // Sample MCQ questions
  const questions = [
    {
      id: 1,
      question: "What is the time complexity of binary search?",
      options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
      correct: 1,
      explanation: "Binary search has O(log n) time complexity as it divides the search space in half with each iteration."
    },
    {
      id: 2,
      question: "Which data structure follows LIFO principle?",
      options: ["Queue", "Stack", "Tree", "Graph"],
      correct: 1,
      explanation: "Stack follows Last In First Out (LIFO) principle where the last element added is the first one to be removed."
    },
    {
      id: 3,
      question: "What is the worst-case time complexity of quicksort?",
      options: ["O(n log n)", "O(n²)", "O(n)", "O(log n)"],
      correct: 1,
      explanation: "Quicksort has O(n²) worst-case time complexity when the pivot is always the smallest or largest element."
    },
    {
      id: 4,
      question: "Which algorithm is used to find the shortest path in a weighted graph?",
      options: ["BFS", "DFS", "Dijkstra's", "Bubble Sort"],
      correct: 2,
      explanation: "Dijkstra's algorithm is used to find the shortest path between nodes in a weighted graph."
    },
    {
      id: 5,
      question: "What is the space complexity of merge sort?",
      options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
      correct: 2,
      explanation: "Merge sort requires O(n) additional space to store the merged subarrays."
    },
    {
      id: 6,
      question: "Which of the following is NOT a linear data structure?",
      options: ["Array", "Linked List", "Tree", "Stack"],
      correct: 2,
      explanation: "Tree is a hierarchical data structure, not linear. Arrays, linked lists, and stacks are linear data structures."
    },
    {
      id: 7,
      question: "What is the time complexity of inserting an element at the beginning of an array?",
      options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
      correct: 2,
      explanation: "Inserting at the beginning of an array requires shifting all existing elements, making it O(n)."
    },
    {
      id: 8,
      question: "Which sorting algorithm has the best average-case time complexity?",
      options: ["Bubble Sort", "Quick Sort", "Selection Sort", "Insertion Sort"],
      correct: 1,
      explanation: "Quick Sort has O(n log n) average-case time complexity, making it one of the most efficient sorting algorithms."
    },
    {
      id: 9,
      question: "What is the maximum number of nodes in a binary tree of height h?",
      options: ["2^h", "2^(h+1) - 1", "h²", "2h"],
      correct: 1,
      explanation: "The maximum number of nodes in a binary tree of height h is 2^(h+1) - 1."
    },
    {
      id: 10,
      question: "Which data structure is best for implementing a priority queue?",
      options: ["Array", "Linked List", "Heap", "Stack"],
      correct: 2,
      explanation: "Heap is the most efficient data structure for implementing a priority queue due to its O(log n) insertion and deletion."
    }
  ];

  // Timer effect
  useEffect(() => {
    if (timeLeft > 0 && !isQuizComplete) {
      const timer = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
      return () => clearInterval(timer);
    } else if (timeLeft === 0 && !isQuizComplete) {
      finishQuiz();
    }
  }, [timeLeft, isQuizComplete]);

  const handleAnswerSelect = (questionId, selectedOption) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: selectedOption
    }));
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const calculateScore = () => {
    let correctAnswers = 0;
    questions.forEach(q => {
      if (answers[q.id] === q.correct) {
        correctAnswers++;
      }
    });
    return correctAnswers;
  };

  const finishQuiz = () => {
    const finalScore = calculateScore();
    setScore(finalScore);
    setIsQuizComplete(true);
    setShowResults(true);
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      finishQuiz();
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  const getProgressPercentage = () => {
    return ((currentQuestion + 1) / questions.length) * 100;
  };

  if (showResults) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <Card className="text-center py-12">
          <div className="text-6xl mb-4">🎯</div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Quiz Complete!</h1>
          
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-8 text-white mb-6">
            <div className="text-4xl font-bold mb-2">{score}/10</div>
            <div className="text-xl mb-4">Your Score</div>
            <div className="text-lg">
              {score >= 8 ? "Excellent! 🏆" : 
               score >= 6 ? "Good Job! 👍" : 
               score >= 4 ? "Not Bad! 😊" : 
               "Keep Practicing! 📚"}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{score}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Correct Answers</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600 dark:text-red-400">{10 - score}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Wrong Answers</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600 dark:text-green-400">{Math.round((score / 10) * 100)}%</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Accuracy</div>
            </div>
          </div>

          <div className="flex space-x-4 justify-center">
            <button
              onClick={() => navigate('/')}
              className="bg-blue-500 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-600 transition-colors"
            >
              🏠 Back to Dashboard
            </button>
            <button
              onClick={() => window.location.reload()}
              className="bg-green-500 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-600 transition-colors"
            >
              🔄 Take Another Quiz
            </button>
          </div>
        </Card>
      </div>
    );
  }

  const currentQ = questions[currentQuestion];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Quiz Practice</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Test your DSA knowledge with these MCQ questions</p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-red-600 dark:text-red-400">{formatTime(timeLeft)}</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Time Remaining</div>
        </div>
      </div>

      {/* Progress Bar */}
      <Card>
        <div className="mb-4">
          <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mb-2">
            <span>Question {currentQuestion + 1} of {questions.length}</span>
            <span>{Math.round(getProgressPercentage())}% Complete</span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
            <div 
              className="bg-blue-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${getProgressPercentage()}%` }}
            ></div>
          </div>
        </div>
      </Card>

      {/* Question Card */}
      <Card className="p-8">
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            {currentQ.question}
          </h2>
        </div>

        <div className="space-y-3">
          {currentQ.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswerSelect(currentQ.id, index)}
              className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                answers[currentQ.id] === index
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400'
                  : 'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500 text-gray-700 dark:text-gray-300'
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                  answers[currentQ.id] === index
                    ? 'border-blue-500 bg-blue-500'
                    : 'border-gray-300 dark:border-gray-600'
                }`}>
                  {answers[currentQ.id] === index && (
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  )}
                </div>
                <span className="font-medium">{String.fromCharCode(65 + index)}.</span>
                <span>{option}</span>
              </div>
            </button>
          ))}
        </div>

        <div className="flex justify-between mt-8">
          <button
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            className={`px-6 py-3 rounded-lg font-medium transition-colors ${
              currentQuestion === 0
                ? 'bg-gray-200 dark:bg-gray-700 text-gray-400 cursor-not-allowed'
                : 'bg-gray-500 text-white hover:bg-gray-600'
            }`}
          >
            ← Previous
          </button>

          <button
            onClick={handleNext}
            className="bg-blue-500 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-600 transition-colors"
          >
            {currentQuestion === questions.length - 1 ? 'Finish Quiz' : 'Next →'}
          </button>
        </div>
      </Card>

      {/* Question Navigation */}
      <Card>
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Question Navigation</h3>
        </div>
        <div className="grid grid-cols-5 gap-2">
          {questions.map((q, index) => (
            <button
              key={q.id}
              onClick={() => setCurrentQuestion(index)}
              className={`p-3 rounded-lg text-sm font-medium transition-colors ${
                index === currentQuestion
                  ? 'bg-blue-500 text-white'
                  : answers[q.id] !== undefined
                  ? 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400 border border-green-300 dark:border-green-600'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              {index + 1}
            </button>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default Quiz; 