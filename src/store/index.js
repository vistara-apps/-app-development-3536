import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// User Store
export const useUserStore = create(
  persist(
    (set, get) => ({
      user: null,
      subscriptionTier: 'starter', // starter, pro, elite
      isAuthenticated: false,
      
      // User actions
      login: (userData) => set({ 
        user: userData, 
        isAuthenticated: true 
      }),
      
      logout: () => set({ 
        user: null, 
        isAuthenticated: false,
        subscriptionTier: 'starter'
      }),
      
      updateSubscription: (tier) => set({ subscriptionTier: tier }),
      
      updateProfile: (updates) => set((state) => ({
        user: { ...state.user, ...updates }
      }))
    }),
    {
      name: 'user-storage',
      partialize: (state) => ({ 
        user: state.user, 
        subscriptionTier: state.subscriptionTier,
        isAuthenticated: state.isAuthenticated 
      })
    }
  )
)

// Progress Store
export const useProgressStore = create(
  persist(
    (set, get) => ({
      completedCourses: [],
      courseProgress: {},
      achievements: [],
      streakData: {
        current: 0,
        longest: 0,
        lastActivity: null
      },
      portfolioData: {
        value: 10000, // Starting virtual portfolio
        totalReturn: 0,
        trades: [],
        performance: []
      },
      
      // Progress actions
      completeCourse: (courseId) => set((state) => ({
        completedCourses: [...state.completedCourses, courseId],
        courseProgress: {
          ...state.courseProgress,
          [courseId]: 100
        }
      })),
      
      updateCourseProgress: (courseId, progress) => set((state) => ({
        courseProgress: {
          ...state.courseProgress,
          [courseId]: progress
        }
      })),
      
      addAchievement: (achievement) => set((state) => ({
        achievements: [...state.achievements, {
          ...achievement,
          unlockedAt: new Date().toISOString()
        }]
      })),
      
      updateStreak: () => set((state) => {
        const today = new Date().toDateString()
        const lastActivity = state.streakData.lastActivity
        
        if (lastActivity === today) return state
        
        const yesterday = new Date()
        yesterday.setDate(yesterday.getDate() - 1)
        
        const newStreak = lastActivity === yesterday.toDateString() 
          ? state.streakData.current + 1 
          : 1
          
        return {
          streakData: {
            current: newStreak,
            longest: Math.max(newStreak, state.streakData.longest),
            lastActivity: today
          }
        }
      }),
      
      updatePortfolio: (updates) => set((state) => ({
        portfolioData: { ...state.portfolioData, ...updates }
      })),
      
      addTrade: (trade) => set((state) => ({
        portfolioData: {
          ...state.portfolioData,
          trades: [...state.portfolioData.trades, {
            ...trade,
            id: Date.now(),
            timestamp: new Date().toISOString()
          }]
        }
      }))
    }),
    {
      name: 'progress-storage'
    }
  )
)

// Strategy Store
export const useStrategyStore = create(
  persist(
    (set, get) => ({
      strategies: [],
      activeStrategy: null,
      backtestResults: {},
      
      // Strategy actions
      saveStrategy: (strategy) => set((state) => {
        const newStrategy = {
          ...strategy,
          id: strategy.id || Date.now(),
          createdAt: strategy.createdAt || new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }
        
        const existingIndex = state.strategies.findIndex(s => s.id === newStrategy.id)
        
        if (existingIndex >= 0) {
          const updatedStrategies = [...state.strategies]
          updatedStrategies[existingIndex] = newStrategy
          return { strategies: updatedStrategies }
        }
        
        return { strategies: [...state.strategies, newStrategy] }
      }),
      
      deleteStrategy: (strategyId) => set((state) => ({
        strategies: state.strategies.filter(s => s.id !== strategyId),
        activeStrategy: state.activeStrategy?.id === strategyId ? null : state.activeStrategy
      })),
      
      setActiveStrategy: (strategy) => set({ activeStrategy: strategy }),
      
      saveBacktestResults: (strategyId, results) => set((state) => ({
        backtestResults: {
          ...state.backtestResults,
          [strategyId]: {
            ...results,
            timestamp: new Date().toISOString()
          }
        }
      }))
    }),
    {
      name: 'strategy-storage'
    }
  )
)

// Learning Store
export const useLearningStore = create(
  persist(
    (set, get) => ({
      courses: [
        {
          id: 1,
          title: 'Market Fundamentals',
          description: 'Learn the basics of financial markets and trading principles',
          modules: [
            { id: 1, title: 'Introduction to Markets', duration: 15, completed: false },
            { id: 2, title: 'Market Participants', duration: 20, completed: false },
            { id: 3, title: 'Order Types', duration: 25, completed: false },
            { id: 4, title: 'Market Hours & Sessions', duration: 15, completed: false }
          ],
          difficulty: 'Beginner',
          estimatedTime: '2h 30m',
          category: 'fundamentals'
        },
        {
          id: 2,
          title: 'Technical Analysis',
          description: 'Master chart patterns and technical indicators',
          modules: [
            { id: 5, title: 'Chart Types & Timeframes', duration: 20, completed: false },
            { id: 6, title: 'Support & Resistance', duration: 30, completed: false },
            { id: 7, title: 'Trend Analysis', duration: 25, completed: false },
            { id: 8, title: 'Technical Indicators', duration: 40, completed: false }
          ],
          difficulty: 'Intermediate',
          estimatedTime: '3h 15m',
          category: 'analysis'
        },
        {
          id: 3,
          title: 'Risk Management',
          description: 'Essential strategies for protecting your capital',
          modules: [
            { id: 9, title: 'Position Sizing', duration: 25, completed: false },
            { id: 10, title: 'Stop Loss Strategies', duration: 30, completed: false },
            { id: 11, title: 'Risk-Reward Ratios', duration: 20, completed: false },
            { id: 12, title: 'Portfolio Diversification', duration: 25, completed: false }
          ],
          difficulty: 'Intermediate',
          estimatedTime: '2h 45m',
          category: 'risk'
        },
        {
          id: 4,
          title: 'Options Trading',
          description: 'Advanced options strategies and techniques',
          modules: [
            { id: 13, title: 'Options Basics', duration: 35, completed: false },
            { id: 14, title: 'Call & Put Options', duration: 40, completed: false },
            { id: 15, title: 'Options Strategies', duration: 45, completed: false },
            { id: 16, title: 'Greeks & Risk Management', duration: 50, completed: false }
          ],
          difficulty: 'Advanced',
          estimatedTime: '4h 20m',
          category: 'advanced'
        }
      ],
      quizzes: {},
      
      // Learning actions
      completeModule: (courseId, moduleId) => set((state) => ({
        courses: state.courses.map(course => 
          course.id === courseId 
            ? {
                ...course,
                modules: course.modules.map(module =>
                  module.id === moduleId 
                    ? { ...module, completed: true }
                    : module
                )
              }
            : course
        )
      })),
      
      saveQuizResult: (moduleId, result) => set((state) => ({
        quizzes: {
          ...state.quizzes,
          [moduleId]: {
            ...result,
            completedAt: new Date().toISOString()
          }
        }
      })),
      
      getCourseProgress: (courseId) => {
        const course = get().courses.find(c => c.id === courseId)
        if (!course) return 0
        
        const completedModules = course.modules.filter(m => m.completed).length
        return Math.round((completedModules / course.modules.length) * 100)
      }
    }),
    {
      name: 'learning-storage'
    }
  )
)
