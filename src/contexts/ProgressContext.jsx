import { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { mockLessons } from '../data/mockLessons';
import { ACHIEVEMENTS } from '../utils/constants';

const ProgressContext = createContext();

export const useProgress = () => useContext(ProgressContext);

export const ProgressProvider = ({ children }) => {
    const { user } = useAuth();
    const [progress, setProgress] = useState({
        completedLessons: [],
        unlockedLessons: [1], // First lesson unlocked by default
        quizScores: {}, // { lessonId: { score: 4, total: 5, percentage: 80 } }
        achievements: [],
        streak: 0,
        lastLoginDate: null,
        coins: 0, // New Coin System
        lastAdWatchTime: null, // Ad watching system
        dailyAdCount: 0,
        lastAdCountReset: null
    });

    // Load progress from local storage on mount or user change
    useEffect(() => {
        if (user) {
            const savedProgress = localStorage.getItem(`progress_${user.uid}`);
            if (savedProgress) {
                setProgress(JSON.parse(savedProgress));
            } else {
                // Initialize new user progress
                setProgress({
                    completedLessons: [],
                    unlockedLessons: [1],
                    quizScores: {},
                    achievements: [],
                    streak: 1,
                    lastLoginDate: new Date().toISOString().split('T')[0],
                    coins: 50 // Welcome bonus
                });
            }
        }
    }, [user]);

    // Save progress to local storage whenever it changes
    useEffect(() => {
        if (user) {
            localStorage.setItem(`progress_${user.uid}`, JSON.stringify(progress));
        }
    }, [progress, user]);

    const unlockLesson = (lessonId) => {
        if (!progress.unlockedLessons.includes(lessonId)) {
            setProgress(prev => ({
                ...prev,
                unlockedLessons: [...prev.unlockedLessons, lessonId]
            }));
        }
    };

    const completeLesson = (lessonId) => {
        if (!progress.completedLessons.includes(lessonId)) {
            setProgress(prev => ({
                ...prev,
                completedLessons: [...prev.completedLessons, lessonId],
                coins: prev.coins + 5 // Lesson completion bonus
            }));
            checkAchievements();
        }
    };

    const saveQuizScore = (lessonId, score, totalQuestions) => {
        const percentage = Math.round((score / totalQuestions) * 100);

        // Calculate earned coins based on performance
        let earnedCoins = 0;
        const previousScore = progress.quizScores[lessonId]?.percentage || 0;

        // Only award coins if it's a better score or first time
        if (percentage > previousScore) {
            if (percentage === 100) {
                earnedCoins = 20; // Perfect score
            } else if (percentage >= 60) {
                earnedCoins = 10; // Passing score
            }
        }

        setProgress(prev => ({
            ...prev,
            quizScores: {
                ...prev.quizScores,
                [lessonId]: { score, totalQuestions, percentage, completedAt: new Date().toISOString() }
            },
            coins: prev.coins + earnedCoins
        }));

        checkAchievements();
        return earnedCoins;
    };

    const updateStreak = () => {
        const today = new Date().toISOString().split('T')[0];
        const lastLogin = progress.lastLoginDate;

        if (lastLogin !== today) {
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            const yesterdayStr = yesterday.toISOString().split('T')[0];

            if (lastLogin === yesterdayStr) {
                // Streak continues
                setProgress(prev => ({
                    ...prev,
                    streak: prev.streak + 1,
                    lastLoginDate: today,
                    coins: prev.coins + 5 // Daily streak bonus
                }));
            } else {
                // Streak broken
                setProgress(prev => ({
                    ...prev,
                    streak: 1,
                    lastLoginDate: today
                }));
            }
        }
    };

    const checkAchievements = () => {
        const newAchievements = [];
        const { completedLessons, quizScores, streak } = progress;

        // First Lesson Completed
        if (completedLessons.length > 0 && !progress.achievements.includes(ACHIEVEMENTS.FIRST_LESSON)) {
            newAchievements.push(ACHIEVEMENTS.FIRST_LESSON);
        }

        // Quiz Master (First 100% score)
        const hasPerfectScore = Object.values(quizScores).some(q => q.percentage === 100);
        if (hasPerfectScore && !progress.achievements.includes(ACHIEVEMENTS.QUIZ_MASTER)) {
            newAchievements.push(ACHIEVEMENTS.QUIZ_MASTER);
        }

        // Streak Master (3 days streak)
        if (streak >= 3 && !progress.achievements.includes(ACHIEVEMENTS.STREAK_MASTER)) {
            newAchievements.push(ACHIEVEMENTS.STREAK_MASTER);
        }

        // Speed Learner (3 lessons completed)
        if (completedLessons.length >= 3 && !progress.achievements.includes(ACHIEVEMENTS.SPEED_LEARNER)) {
            newAchievements.push(ACHIEVEMENTS.SPEED_LEARNER);
        }

        if (newAchievements.length > 0) {
            setProgress(prev => ({
                ...prev,
                achievements: [...prev.achievements, ...newAchievements],
                coins: prev.coins + (newAchievements.length * 15) // Achievement bonus
            }));
        }
    };

    const getTotalProgress = (totalLessons) => {
        return Math.round((progress.completedLessons.length / totalLessons) * 100);
    };

    const addCoins = (amount) => {
        setProgress(prev => ({
            ...prev,
            coins: prev.coins + amount
        }));
    };

    const spendCoins = (amount) => {
        if (progress.coins >= amount) {
            setProgress(prev => ({
                ...prev,
                coins: prev.coins - amount
            }));
            return true;
        }
        return false;
    };

    const isLessonUnlocked = (lessonId) => {
        return progress.unlockedLessons.includes(lessonId);
    };

    const isLessonCompleted = (lessonId) => {
        return progress.completedLessons.includes(lessonId);
    };

    // Ad Watching System
    const AD_COOLDOWN = 5 * 60 * 1000; // 5 minutes in milliseconds
    const DAILY_AD_LIMIT = 10;
    const AD_REWARD = 25;

    const canWatchAd = () => {
        const now = Date.now();
        const lastAdTime = progress.lastAdWatchTime;
        const lastReset = progress.lastAdCountReset;

        // Check if it's a new day
        const today = new Date().toISOString().split('T')[0];
        const resetDate = lastReset ? new Date(lastReset).toISOString().split('T')[0] : null;

        let currentDailyCount = progress.dailyAdCount;
        if (resetDate !== today) {
            currentDailyCount = 0;
        }

        // Check cooldown and daily limit
        const timeSinceLastAd = lastAdTime ? now - lastAdTime : AD_COOLDOWN + 1;
        const cooldownPassed = timeSinceLastAd >= AD_COOLDOWN;
        const underDailyLimit = currentDailyCount < DAILY_AD_LIMIT;

        return cooldownPassed && underDailyLimit;
    };

    const getAdCooldownRemaining = () => {
        if (!progress.lastAdWatchTime) return 0;
        const now = Date.now();
        const timeSinceLastAd = now - progress.lastAdWatchTime;
        const remaining = AD_COOLDOWN - timeSinceLastAd;
        return remaining > 0 ? Math.ceil(remaining / 1000) : 0; // Return seconds
    };

    const watchAd = () => {
        const now = Date.now();
        const today = new Date().toISOString().split('T')[0];
        const resetDate = progress.lastAdCountReset ? new Date(progress.lastAdCountReset).toISOString().split('T')[0] : null;

        const newDailyCount = resetDate === today ? progress.dailyAdCount + 1 : 1;

        setProgress(prev => ({
            ...prev,
            coins: prev.coins + AD_REWARD,
            lastAdWatchTime: now,
            dailyAdCount: newDailyCount,
            lastAdCountReset: now
        }));

        return AD_REWARD;
    };

    const value = {
        progress,
        unlockLesson,
        completeLesson,
        saveQuizScore,
        updateStreak,
        getTotalProgress,
        addCoins,
        spendCoins,
        isLessonUnlocked,
        isLessonCompleted,
        canWatchAd,
        getAdCooldownRemaining,
        watchAd
    };

    return (
        <ProgressContext.Provider value={value}>
            {children}
        </ProgressContext.Provider>
    );
};
