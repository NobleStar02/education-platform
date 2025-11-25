// Difficulty levels
export const DIFFICULTY_LEVELS = {
    BEGINNER: 'beginner',
    INTERMEDIATE: 'intermediate',
    ADVANCED: 'advanced'
};

export const DIFFICULTY_LABELS = {
    [DIFFICULTY_LEVELS.BEGINNER]: 'Başlangıç',
    [DIFFICULTY_LEVELS.INTERMEDIATE]: 'Orta',
    [DIFFICULTY_LEVELS.ADVANCED]: 'İleri'
};

// Subscription tiers
export const SUBSCRIPTION_TIERS = {
    FREE: 'free',
    PREMIUM: 'premium'
};

// Achievement types
export const ACHIEVEMENTS = {
    FIRST_LESSON: 'first_lesson',
    FIRST_QUIZ: 'first_quiz',
    PERFECT_SCORE: 'perfect_score',
    WEEK_STREAK: 'week_streak',
    MONTH_STREAK: 'month_streak',
    ALL_BEGINNER: 'all_beginner',
    ALL_INTERMEDIATE: 'all_intermediate',
    ALL_ADVANCED: 'all_advanced',
    MASTER: 'master'
};

export const ACHIEVEMENT_INFO = {
    [ACHIEVEMENTS.FIRST_LESSON]: {
        title: 'İlk Adım',
        description: 'İlk dersini tamamladın!',
        icon: '🎯'
    },
    [ACHIEVEMENTS.FIRST_QUIZ]: {
        title: 'Test Uzmanı',
        description: 'İlk testini tamamladın!',
        icon: '📝'
    },
    [ACHIEVEMENTS.PERFECT_SCORE]: {
        title: 'Mükemmel!',
        description: 'Bir testten tam puan aldın!',
        icon: '💯'
    },
    [ACHIEVEMENTS.WEEK_STREAK]: {
        title: '7 Gün Streak',
        description: '7 gün üst üste giriş yaptın!',
        icon: '🔥'
    },
    [ACHIEVEMENTS.MONTH_STREAK]: {
        title: '30 Gün Streak',
        description: '30 gün üst üste giriş yaptın!',
        icon: '🏆'
    },
    [ACHIEVEMENTS.ALL_BEGINNER]: {
        title: 'Başlangıç Ustası',
        description: 'Tüm başlangıç derslerini tamamladın!',
        icon: '🌟'
    },
    [ACHIEVEMENTS.ALL_INTERMEDIATE]: {
        title: 'Orta Seviye Uzmanı',
        description: 'Tüm orta seviye dersleri tamamladın!',
        icon: '⭐'
    },
    [ACHIEVEMENTS.ALL_ADVANCED]: {
        title: 'İleri Seviye Şampiyonu',
        description: 'Tüm ileri seviye dersleri tamamladın!',
        icon: '🥇'
    },
    [ACHIEVEMENTS.MASTER]: {
        title: 'Kod Ustası',
        description: 'Tüm dersleri tamamladın!',
        icon: '👑'
    }
};

// Routes
export const ROUTES = {
    HOME: '/',
    LOGIN: '/login',
    DASHBOARD: '/dashboard',
    LESSONS: '/lessons',
    LESSON_DETAIL: '/lesson/:id',
    QUIZ: '/quiz/:id',
    PROFILE: '/profile',
    SUBSCRIPTION: '/subscription'
};

// Local storage keys
export const STORAGE_KEYS = {
    THEME: 'theme_preference',
    PROGRESS: 'coding_education_progress',
    SUBSCRIPTION: 'subscription_status'
};

// Ad watch duration (in seconds)
export const AD_WATCH_DURATION = 30;

// Quiz passing score (percentage)
export const QUIZ_PASSING_SCORE = 70;
