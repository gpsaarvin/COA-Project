import React, { useState, useEffect } from "react";
import {
  Calculator,
  Clock,
  CheckCircle,
  XCircle,
  Play,
  Binary,
  Home,
  BookOpen,
  Hash,
  Settings,
  Moon,
  Sun,
  Menu,
  X,
  Trophy,
  Target,
} from "lucide-react";
import {
  QuizManager,
  DIFFICULTY_LEVELS,
  TOPICS,
  QUESTION_TYPES,
} from "../../utils/quiz";

export default function QuizPage() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [quizManager] = useState(new QuizManager());

  // Quiz states
  const [quizState, setQuizState] = useState("setup"); // setup, active, completed
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [userAnswer, setUserAnswer] = useState("");
  const [progress, setProgress] = useState({
    current: 0,
    total: 0,
    percentage: 0,
  });
  const [score, setScore] = useState(null);
  const [timeRemaining, setTimeRemaining] = useState(null);

  // Quiz settings
  const [settings, setSettings] = useState({
    difficulty: DIFFICULTY_LEVELS.BEGINNER,
    topics: [TOPICS.BASES],
    questionCount: 5,
    timeLimit: null,
  });

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle("dark");
  };

  const navigationItems = [
    { name: "Home", href: "/", icon: Home },
    { name: "Base Converter", href: "/converters/base", icon: Binary },
    { name: "IEEE 754", href: "/converters/ieee754", icon: Calculator },
    { name: "Arithmetic", href: "/arithmetic", icon: Hash },
    { name: "Bitwise Tools", href: "/bitwise", icon: Settings },
    { name: "Quiz & Practice", href: "/quiz", icon: BookOpen, active: true },
    { name: "Resources", href: "/resources", icon: BookOpen },
  ];

  // Start quiz
  const startQuiz = () => {
    const questions = quizManager.generateQuiz(settings);
    if (questions.length === 0) {
      alert("No questions available for selected criteria");
      return;
    }

    setCurrentQuestion(quizManager.getCurrentQuestion());
    setQuizState("active");
    setProgress(quizManager.getProgress());
    setUserAnswer("");

    if (settings.timeLimit) {
      setTimeRemaining(settings.timeLimit * 60); // Convert minutes to seconds
    }
  };

  // Submit answer and move to next
  const submitAnswer = () => {
    if (!userAnswer.trim()) return;

    const isCorrect = quizManager.submitAnswer(userAnswer);
    const nextQuestion = quizManager.nextQuestion();

    if (nextQuestion) {
      setCurrentQuestion(nextQuestion);
      setProgress(quizManager.getProgress());
      setUserAnswer("");
    } else {
      // Quiz completed
      const finalScore = quizManager.calculateScore();
      setScore(finalScore);
      setQuizState("completed");

      // Save quiz results to backend
      saveQuizResults(finalScore);
    }
  };

  // Save quiz results to backend
  const saveQuizResults = async (finalScore) => {
    try {
      const response = await fetch("/api/quiz", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          difficulty: settings.difficulty,
          topics: settings.topics,
          score: finalScore.score,
          correctAnswers: finalScore.correct,
          totalQuestions: finalScore.total,
          timeSpentSeconds: Math.round(finalScore.timeSpent / 1000),
          answers: finalScore.details.map((detail) => ({
            questionId: detail.questionId,
            userAnswer: detail.userAnswer,
            correctAnswer: detail.correctAnswer,
            isCorrect: detail.isCorrect,
            timeSpent: detail.timeSpent,
          })),
          settings: settings,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to save quiz results");
      }

      const data = await response.json();
      console.log("Quiz results saved:", data);
    } catch (error) {
      console.error("Error saving quiz results:", error);
      // Continue anyway - don't block user experience
    }
  };

  // Timer effect
  useEffect(() => {
    if (quizState === "active" && timeRemaining > 0) {
      const timer = setTimeout(() => {
        setTimeRemaining(timeRemaining - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (timeRemaining === 0) {
      // Time's up
      const finalScore = quizManager.calculateScore();
      setScore(finalScore);
      setQuizState("completed");
    }
  }, [quizState, timeRemaining]);

  // Format time
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className={`min-h-screen ${isDarkMode ? "dark" : ""}`}>
      <div className="min-h-screen bg-[#FBFBFB] dark:bg-[#0B1220] font-inter transition-colors duration-300">
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />

        {/* Mobile Navigation */}
        <div className="md:hidden w-full bg-white dark:bg-gray-800 flex items-center justify-between px-4 py-3 border-b border-[#E8E8E8] dark:border-gray-700 relative z-20">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2"
          >
            {isMobileMenuOpen ? (
              <X className="w-5 h-5 text-black dark:text-white" />
            ) : (
              <Menu className="w-5 h-5 text-black dark:text-white" />
            )}
          </button>
          <span className="font-inter font-semibold text-sm tracking-wider text-black dark:text-white">
            QUIZ & PRACTICE
          </span>
          <button onClick={toggleTheme} className="p-2">
            {isDarkMode ? (
              <Sun className="w-5 h-5 text-white" />
            ) : (
              <Moon className="w-5 h-5 text-black" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div
            className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <div className="absolute left-0 top-0 h-full w-64 bg-white dark:bg-gray-800 shadow-lg">
              <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                <h2 className="font-semibold text-lg text-black dark:text-white">
                  Navigation
                </h2>
              </div>
              <nav className="p-4 space-y-2">
                {navigationItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className={`flex items-center space-x-3 p-3 rounded-lg transition-colors ${
                      item.active
                        ? "bg-[#1E5AA7] text-white"
                        : "hover:bg-gray-100 dark:hover:bg-gray-700 text-black dark:text-white"
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <item.icon className="w-5 h-5" />
                    <span className="font-medium">{item.name}</span>
                  </a>
                ))}
              </nav>
            </div>
          </div>
        )}

        <div className="flex min-h-screen">
          {/* Desktop Sidebar Navigation */}
          <div className="hidden md:flex w-64 bg-white dark:bg-gray-800 flex-col relative z-10 border-r border-[#E8E8E8] dark:border-gray-700">
            <div className="p-6 border-b border-[#E8E8E8] dark:border-gray-700">
              <div className="flex items-center justify-between">
                <h1 className="font-playfair font-semibold text-lg text-[#1E5AA7] dark:text-[#5EA1FF]">
                  Number Systems
                </h1>
                <button
                  onClick={toggleTheme}
                  className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  {isDarkMode ? (
                    <Sun className="w-5 h-5 text-white" />
                  ) : (
                    <Moon className="w-5 h-5 text-black" />
                  )}
                </button>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                Computer Architecture Learning Platform
              </p>
            </div>

            <nav className="flex-1 p-4">
              <div className="space-y-2">
                {navigationItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className={`flex items-center space-x-3 p-3 rounded-lg transition-colors group ${
                      item.active
                        ? "bg-[#1E5AA7] text-white"
                        : "hover:bg-[#F3F4F6] dark:hover:bg-gray-700 text-black dark:text-white"
                    }`}
                  >
                    <item.icon
                      className={`w-5 h-5 ${
                        item.active
                          ? "text-white"
                          : "text-[#1E5AA7] dark:text-[#5EA1FF] group-hover:text-[#2B6CB0] dark:group-hover:text-[#5EA1FF]"
                      }`}
                    />
                    <span className="font-medium">{item.name}</span>
                  </a>
                ))}
              </div>
            </nav>
          </div>

          {/* Main Content */}
          <div className="flex-1 p-6">
            <div className="max-w-4xl mx-auto">
              {/* Quiz Setup */}
              {quizState === "setup" && (
                <div>
                  <div className="mb-8">
                    <h2 className="font-playfair font-semibold text-3xl text-black dark:text-white mb-2">
                      Quiz & Practice
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400">
                      Test your knowledge of number systems and computer
                      architecture
                    </p>
                  </div>

                  <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-[#E8E8E8] dark:border-gray-700">
                    <h3 className="font-semibold text-lg text-black dark:text-white mb-4">
                      Quiz Settings
                    </h3>

                    {/* Difficulty */}
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-black dark:text-white mb-2">
                        Difficulty
                      </label>
                      <select
                        value={settings.difficulty}
                        onChange={(e) =>
                          setSettings({
                            ...settings,
                            difficulty: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-black dark:text-white"
                      >
                        <option value={DIFFICULTY_LEVELS.BEGINNER}>
                          Beginner
                        </option>
                        <option value={DIFFICULTY_LEVELS.INTERMEDIATE}>
                          Intermediate
                        </option>
                        <option value={DIFFICULTY_LEVELS.ADVANCED}>
                          Advanced
                        </option>
                      </select>
                    </div>

                    {/* Topic */}
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-black dark:text-white mb-2">
                        Topic
                      </label>
                      <select
                        value={settings.topics[0]}
                        onChange={(e) =>
                          setSettings({ ...settings, topics: [e.target.value] })
                        }
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-black dark:text-white"
                      >
                        <option value={TOPICS.BASES}>Base Conversions</option>
                        <option value={TOPICS.SIGNED}>Signed Numbers</option>
                        <option value={TOPICS.FLOATING}>IEEE 754</option>
                        <option value={TOPICS.BITWISE}>
                          Bitwise Operations
                        </option>
                      </select>
                    </div>

                    {/* Question Count */}
                    <div className="mb-6">
                      <label className="block text-sm font-medium text-black dark:text-white mb-2">
                        Number of Questions
                      </label>
                      <input
                        type="number"
                        value={settings.questionCount}
                        onChange={(e) =>
                          setSettings({
                            ...settings,
                            questionCount: parseInt(e.target.value) || 5,
                          })
                        }
                        min="3"
                        max="20"
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-black dark:text-white"
                      />
                    </div>

                    <button
                      onClick={startQuiz}
                      className="w-full bg-[#1E5AA7] dark:bg-[#5EA1FF] text-white dark:text-black font-semibold py-3 rounded-lg hover:bg-[#2B6CB0] dark:hover:bg-[#4A90E2] transition-colors flex items-center justify-center space-x-2"
                    >
                      <Play className="w-5 h-5" />
                      <span>Start Quiz</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Active Quiz */}
              {quizState === "active" && currentQuestion && (
                <div>
                  {/* Progress Bar */}
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-black dark:text-white">
                        Question {progress.current} of {progress.total}
                      </span>
                      {timeRemaining && (
                        <div className="flex items-center space-x-1 text-sm font-medium text-black dark:text-white">
                          <Clock className="w-4 h-4" />
                          <span>{formatTime(timeRemaining)}</span>
                        </div>
                      )}
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-[#1E5AA7] dark:bg-[#5EA1FF] h-2 rounded-full transition-all duration-300"
                        style={{ width: `${progress.percentage}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Question */}
                  <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-[#E8E8E8] dark:border-gray-700 mb-6">
                    <h3 className="font-semibold text-lg text-black dark:text-white mb-4">
                      {currentQuestion.prompt}
                    </h3>

                    {/* Multiple Choice */}
                    {currentQuestion.type === QUESTION_TYPES.MCQ && (
                      <div className="space-y-2">
                        {currentQuestion.options.map((option, index) => (
                          <label
                            key={index}
                            className="flex items-center space-x-3 p-3 border border-gray-300 dark:border-gray-600 rounded cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700"
                          >
                            <input
                              type="radio"
                              name="answer"
                              value={option}
                              checked={userAnswer === option}
                              onChange={(e) => setUserAnswer(e.target.value)}
                              className="text-[#1E5AA7]"
                            />
                            <span className="font-mono text-black dark:text-white">
                              {option}
                            </span>
                          </label>
                        ))}
                      </div>
                    )}

                    {/* Fill In */}
                    {currentQuestion.type === QUESTION_TYPES.FILL_IN && (
                      <input
                        type="text"
                        value={userAnswer}
                        onChange={(e) => setUserAnswer(e.target.value)}
                        placeholder="Enter your answer..."
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-black dark:text-white font-mono"
                      />
                    )}

                    {/* True/False */}
                    {currentQuestion.type === QUESTION_TYPES.TRUE_FALSE && (
                      <div className="space-y-2">
                        {["true", "false"].map((option) => (
                          <label
                            key={option}
                            className="flex items-center space-x-3 p-3 border border-gray-300 dark:border-gray-600 rounded cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700"
                          >
                            <input
                              type="radio"
                              name="answer"
                              value={option === "true"}
                              checked={userAnswer === (option === "true")}
                              onChange={(e) => setUserAnswer(option === "true")}
                              className="text-[#1E5AA7]"
                            />
                            <span className="text-black dark:text-white capitalize">
                              {option}
                            </span>
                          </label>
                        ))}
                      </div>
                    )}
                  </div>

                  <button
                    onClick={submitAnswer}
                    disabled={!userAnswer}
                    className="w-full bg-[#1E5AA7] dark:bg-[#5EA1FF] text-white dark:text-black font-semibold py-3 rounded-lg hover:bg-[#2B6CB0] dark:hover:bg-[#4A90E2] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {progress.current === progress.total
                      ? "Finish Quiz"
                      : "Next Question"}
                  </button>
                </div>
              )}

              {/* Quiz Results */}
              {quizState === "completed" && score && (
                <div className="text-center">
                  <div className="mb-6">
                    <Trophy className="w-16 h-16 text-[#1E5AA7] dark:text-[#5EA1FF] mx-auto mb-4" />
                    <h2 className="font-playfair font-semibold text-3xl text-black dark:text-white mb-2">
                      Quiz Complete!
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400">
                      Here are your results
                    </p>
                  </div>

                  <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-[#E8E8E8] dark:border-gray-700 mb-6">
                    <div className="text-center mb-4">
                      <div className="text-4xl font-bold text-[#1E5AA7] dark:text-[#5EA1FF] mb-2">
                        {score.score}%
                      </div>
                      <p className="text-black dark:text-white">
                        {score.correct} out of {score.total} correct
                      </p>
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Time taken: {Math.round(score.timeSpent / 1000)} seconds
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setQuizState("setup");
                      setScore(null);
                      setUserAnswer("");
                    }}
                    className="bg-[#1E5AA7] dark:bg-[#5EA1FF] text-white dark:text-black font-semibold py-3 px-8 rounded-lg hover:bg-[#2B6CB0] dark:hover:bg-[#4A90E2] transition-colors"
                  >
                    Take Another Quiz
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        <style jsx global>{`
          .font-inter {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
          }
          .font-playfair {
            font-family: 'Playfair Display', Georgia, serif;
          }
        `}</style>
      </div>
    </div>
  );
}
