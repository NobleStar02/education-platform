import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useProgress } from '../../contexts/ProgressContext';
import { mockLessons } from '../../data/mockLessons';
import { FaFire, FaTrophy, FaBook, FaStar, FaCoins, FaSignOutAlt, FaUser, FaTv } from 'react-icons/fa';
import Button from '../common/Button';
import AdWatchModal from '../ad/AdWatchModal';
import './Dashboard.css';

const Dashboard = () => {
    const { user, signOut } = useAuth();
    const { progress, updateStreak, getTotalProgress, canWatchAd, watchAd, getAdCooldownRemaining } = useProgress();
    const navigate = useNavigate();
    const [showAdModal, setShowAdModal] = useState(false);

    useEffect(() => {
        updateStreak();
    }, []);

    const nextLessonId = progress.completedLessons.length + 1;
    const nextLesson = mockLessons.find(l => l.id === nextLessonId) || mockLessons[0];
    const totalProgress = getTotalProgress(mockLessons.length);

    const handleSignOut = async () => {
        try {
            await signOut();
            navigate('/');
        } catch (error) {
            console.error('Sign out error:', error);
        }
    };

    const handleWatchAd = () => {
        if (canWatchAd()) {
            setShowAdModal(true);
        }
    };

    const handleAdComplete = () => {
        watchAd();
    };

    const formatCooldownTime = (seconds) => {
        const minutes = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${minutes}:${secs.toString().padStart(2, '0')}`;
    };

    return (
        <div className="dashboard-page">
            {/* Header */}
            <header className="dashboard-header">
                <div className="container">
                    <div className="header-content">
                        <div className="header-left">
                            <h1 className="logo">💻 KodEğitim</h1>
                        </div>
                        <nav className="header-nav">
                            <div className="coin-display" onClick={() => navigate('/store')} style={{ cursor: 'pointer' }}>
                                <FaCoins className="coin-icon" />
                                <span>{progress.coins}</span>
                            </div>
                            <Button variant="secondary" onClick={() => navigate('/profile')} icon={<FaUser />}>
                                Profil
                            </Button>
                            <Button variant="outline" onClick={handleSignOut} icon={<FaSignOutAlt />}>
                                Çıkış
                            </Button>
                        </nav>
                    </div>
                </div>
            </header>

            <main className="dashboard-main">
                <div className="container">
                    {/* Welcome Section */}
                    <section className="welcome-section glass-card">
                        <div className="welcome-text">
                            <h2>Hoş geldin, {user?.displayName || 'Öğrenci'}! 👋</h2>
                            <p>Bugün kodlama öğrenmek için harika bir gün.</p>
                        </div>
                        <div className="progress-circle">
                            <svg viewBox="0 0 36 36" className="circular-chart">
                                <path d="M18 2.0845
                                    a 15.9155 15.9155 0 0 1 0 31.831
                                    a 15.9155 15.9155 0 0 1 0 -31.831"
                                    fill="none"
                                    stroke="#444"
                                    strokeWidth="3"
                                />
                                <path d="M18 2.0845
                                    a 15.9155 15.9155 0 0 1 0 31.831
                                    a 15.9155 15.9155 0 0 1 0 -31.831"
                                    fill="none"
                                    stroke="#6366f1"
                                    strokeWidth="3"
                                    strokeDasharray={`${totalProgress}, 100`}
                                    className="circle-progress"
                                />
                                <text x="18" y="20.35" className="percentage">{totalProgress}%</text>
                            </svg>
                        </div>
                    </section>

                    {/* Stats Grid */}
                    <div className="stats-grid">
                        <div className="stat-card glass-card">
                            <div className="stat-icon fire">
                                <FaFire />
                            </div>
                            <div className="stat-info">
                                <h3>{progress.streak} Gün</h3>
                                <p>Günlük Seri</p>
                            </div>
                        </div>
                        <div className="stat-card glass-card">
                            <div className="stat-icon trophy">
                                <FaTrophy />
                            </div>
                            <div className="stat-info">
                                <h3>{progress.achievements.length}</h3>
                                <p>Başarım</p>
                            </div>
                        </div>
                        <div className="stat-card glass-card">
                            <div className="stat-icon star">
                                <FaStar />
                            </div>
                            <div className="stat-info">
                                <h3>{Object.keys(progress.quizScores).length}</h3>
                                <p>Tamamlanan Test</p>
                            </div>
                        </div>
                        <div className="stat-card glass-card">
                            <div className="stat-icon coins">
                                <FaCoins />
                            </div>
                            <div className="stat-info">
                                <h3>{progress.coins}</h3>
                                <p>KodCoin</p>
                            </div>
                        </div>
                    </div>

                    {/* Ad Watch Card */}
                    <section className="ad-watch-card glass-card">
                        <div className="ad-watch-content">
                            <div className="ad-watch-icon">
                                <FaTv />
                            </div>
                            <div className="ad-watch-info">
                                <h3>Ücretsiz Coin Kazan!</h3>
                                <p>Reklam izleyerek 25 coin kazanabilirsin</p>
                                {!canWatchAd() && getAdCooldownRemaining() > 0 && (
                                    <span className="cooldown-text">
                                        Sonraki reklam: {formatCooldownTime(getAdCooldownRemaining())}
                                    </span>
                                )}
                                {!canWatchAd() && getAdCooldownRemaining() === 0 && progress.dailyAdCount >= 10 && (
                                    <span className="cooldown-text">
                                        Günlük limit doldu (10/10)
                                    </span>
                                )}
                            </div>
                            <Button
                                variant="primary"
                                onClick={handleWatchAd}
                                disabled={!canWatchAd()}
                                icon={<FaTv />}
                            >
                                {canWatchAd() ? 'Reklam İzle' : 'Bekle'}
                            </Button>
                        </div>
                    </section>

                    {/* Continue Learning */}
                    <section className="continue-learning glass-card">
                        <div className="section-header">
                            <h3>Öğrenmeye Devam Et</h3>
                            <Button variant="text" onClick={() => navigate('/lessons')}>Tüm Dersler →</Button>
                        </div>
                        <div className="next-lesson-card">
                            <div className="lesson-info">
                                <span className="lesson-label">SIRADAKİ DERS</span>
                                <h4>{nextLesson.title}</h4>
                                <p>{nextLesson.description}</p>
                                <div className="lesson-meta">
                                    <span><FaBook /> {nextLesson.difficulty}</span>
                                    <span>•</span>
                                    <span>{nextLesson.duration}</span>
                                </div>
                            </div>
                            <Button variant="primary" onClick={() => navigate(`/lesson/${nextLesson.id}`)}>
                                Derse Başla
                            </Button>
                        </div>
                    </section>
                </div>
            </main>

            {/* Ad Watch Modal */}
            <AdWatchModal
                isOpen={showAdModal}
                onClose={() => setShowAdModal(false)}
                onAdComplete={handleAdComplete}
            />
        </div>
    );
};

export default Dashboard;
