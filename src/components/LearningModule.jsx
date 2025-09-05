import React, { useState } from 'react'
import { ArrowLeft, CheckCircle, Play, BookOpen, HelpCircle } from 'lucide-react'
import ProgressBar from './ProgressBar'

const LearningModule = ({ onBack }) => {
  const [currentLesson, setCurrentLesson] = useState(0)
  const [quizAnswers, setQuizAnswers] = useState({})
  const [showQuiz, setShowQuiz] = useState(false)

  const lessons = [
    {
      id: 1,
      title: 'Understanding Market Basics',
      content: 'Markets are platforms where buyers and sellers come together to trade financial instruments. The price of any asset is determined by supply and demand dynamics.',
      type: 'content',
      completed: true
    },
    {
      id: 2,
      title: 'Types of Orders',
      content: 'Learn about different order types: Market orders execute immediately at current price, while limit orders execute only at specified price or better.',
      type: 'content',
      completed: true
    },
    {
      id: 3,
      title: 'Risk vs Reward',
      content: 'Every investment carries risk. Understanding the relationship between potential returns and potential losses is crucial for successful trading.',
      type: 'content',
      completed: false
    },
    {
      id: 4,
      title: 'Knowledge Check',
      content: '',
      type: 'quiz',
      completed: false
    }
  ]

  const quizQuestions = [
    {
      question: 'What determines the price of an asset in the market?',
      options: ['Government regulation', 'Supply and demand', 'Company size', 'Market hours'],
      correct: 1
    },
    {
      question: 'Which order type executes immediately at the current market price?',
      options: ['Limit order', 'Stop order', 'Market order', 'Conditional order'],
      correct: 2
    }
  ]

  const handleQuizAnswer = (questionIndex, answerIndex) => {
    setQuizAnswers(prev => ({
      ...prev,
      [questionIndex]: answerIndex
    }))
  }

  const handleNextLesson = () => {
    if (currentLesson < lessons.length - 1) {
      setCurrentLesson(currentLesson + 1)
      if (lessons[currentLesson + 1].type === 'quiz') {
        setShowQuiz(true)
      }
    }
  }

  const handlePrevLesson = () => {
    if (currentLesson > 0) {
      setCurrentLesson(currentLesson - 1)
      setShowQuiz(lessons[currentLesson - 1].type === 'quiz')
    }
  }

  const currentLessonData = lessons[currentLesson]
  const progress = ((currentLesson + 1) / lessons.length) * 100

  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      {/* Header */}
      <div className="flex items-center mb-8">
        <button 
          onClick={onBack}
          className="flex items-center space-x-2 text-gray-400 hover:text-white mr-6"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Dashboard</span>
        </button>
        <div className="flex-1">
          <h1 className="text-2xl font-bold mb-2">Market Fundamentals</h1>
          <ProgressBar current={progress} total={100} label="Course Progress" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Lesson Navigation */}
        <div className="lg:col-span-1">
          <div className="bg-dark-surface border border-dark-border rounded-lg p-6">
            <h3 className="font-semibold mb-4">Lessons</h3>
            <div className="space-y-2">
              {lessons.map((lesson, index) => (
                <button
                  key={lesson.id}
                  onClick={() => {
                    setCurrentLesson(index)
                    setShowQuiz(lesson.type === 'quiz')
                  }}
                  className={`w-full flex items-center space-x-3 p-3 rounded-lg text-left transition-colors ${
                    index === currentLesson 
                      ? 'bg-purple-500/20 text-purple-400' 
                      : 'hover:bg-white/5'
                  }`}
                >
                  <div className="flex-shrink-0">
                    {lesson.completed ? (
                      <CheckCircle className="w-5 h-5 text-green-400" />
                    ) : lesson.type === 'quiz' ? (
                      <HelpCircle className="w-5 h-5 text-purple-400" />
                    ) : (
                      <BookOpen className="w-5 h-5 text-gray-400" />
                    )}
                  </div>
                  <span className="text-sm">{lesson.title}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          <div className="bg-dark-surface border border-dark-border rounded-lg p-8">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 bg-purple-500/20 rounded-lg">
                {currentLessonData.type === 'quiz' ? (
                  <HelpCircle className="w-5 h-5 text-purple-400" />
                ) : (
                  <BookOpen className="w-5 h-5 text-purple-400" />
                )}
              </div>
              <h2 className="text-xl font-semibold">{currentLessonData.title}</h2>
            </div>

            {!showQuiz ? (
              <div className="prose prose-invert max-w-none">
                <p className="text-gray-300 leading-relaxed text-lg mb-6">
                  {currentLessonData.content}
                </p>
                
                {currentLessonData.type === 'content' && (
                  <div className="bg-dark-bg rounded-lg p-6 border border-dark-border">
                    <h4 className="font-semibold mb-3">Key Takeaway</h4>
                    <p className="text-gray-400">
                      Understanding these fundamental concepts will help you make more informed trading decisions and manage risk effectively.
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-6">
                {quizQuestions.map((question, qIndex) => (
                  <div key={qIndex} className="border border-dark-border rounded-lg p-6">
                    <h4 className="font-semibold mb-4">{question.question}</h4>
                    <div className="space-y-2">
                      {question.options.map((option, oIndex) => (
                        <button
                          key={oIndex}
                          onClick={() => handleQuizAnswer(qIndex, oIndex)}
                          className={`w-full text-left p-3 rounded-lg border transition-colors ${
                            quizAnswers[qIndex] === oIndex
                              ? 'border-purple-500 bg-purple-500/10'
                              : 'border-dark-border hover:border-gray-600'
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-dark-border">
              <button
                onClick={handlePrevLesson}
                disabled={currentLesson === 0}
                className="px-4 py-2 border border-dark-border rounded-lg hover:bg-white/5 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              
              <span className="text-sm text-gray-400">
                {currentLesson + 1} of {lessons.length}
              </span>
              
              <button
                onClick={handleNextLesson}
                disabled={currentLesson === lessons.length - 1}
                className="px-4 py-2 bg-purple-500 hover:bg-purple-600 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {currentLesson === lessons.length - 1 ? 'Complete' : 'Next'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LearningModule
