import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useProgress } from '../../contexts/ProgressContext';
import { mockLessons } from '../../data/mockLessons';
import { FaHome, FaSignOutAlt, FaTrophy, FaFire, FaBook, FaChartLine, FaCoins } from 'react-icons/fa';
import Button from '../common/Button';
import { ACHIEVEMENT_INFO } from '../../utils/constants';
import './ProfilePage.css';

const ProfilePage = () => {
    const navigate = useNavigate();
    const { user, signOut } = useAuth();
    const { progress, getTotalProgress } = useProgress();

    const totalLessons = mockLessons.length;
    const completedCount = progress.completedLessons.length;
    const totalProgress = getTotalProgress(totalLessons);

    const totalQuizScore = Object.values(progress.quizScores).reduce((sum, quiz) => {
        return sum + quiz.percentage;
    }, 0);
    const averageQuizScore = Object.keys(progress.quizScores).length > 0
        ? Math.round(totalQuizScore / Object.keys(progress.quizScores).length)
        : 0;

    const handleSignOut = async () => {
        try {
            await signOut();
            navigate('/');
        } catch (error) {
            console.error('Sign out error:', error);
        }
    };

    return (
        <div className="profile-page">
            {/* Header */}
            <header className="dashboard-header">
                <div className="container">
                    <div className="header-content">
                        <div className="header-left">
                            <h1 className="logo">💻 KodEğitim</h1>
                        </div>
                        <nav className="header-nav">
                            <Button variant="secondary" onClick={() => navigate('/dashboard')} icon={<FaHome />}>
                                Ana Sayfa
                            </Button>
                            <Button variant="secondary" onClick={() => navigate('/lessons')}>
                                Dersler
                            </Button>
                            <Button variant="outline" onClick={handleSignOut} icon={<FaSignOutAlt />}>
                                Çıkış
                            </Button>
                        </nav>
                    </div>
                </div>
            </header>

            <main className="profile-main">
                <div className="container">
                    {/* Profile Header */}
                    <div className="profile-header glass-card">
                        {user?.photoURL && (
                            <img src={user.photoURL} alt="Profile" className="profile-avatar" />
                        )}
                        <div className="profile-info">
                            <h2>{user?.displayName || 'Öğrenci'}</h2>
                            <p>{user?.email}</p>
                        </div>
                    </div>

                    {/* Stats Overview */}
                    <div className="stats-overview">
                        <div className="stat-box glass-card">
                            <FaBook className="stat-icon" />
                            <h3>{completedCount}</h3>
                            <p>Tamamlanan Ders</p>
                        </div>
                        <div className="stat-box glass-card">
                            <FaChartLine className="stat-icon" />
                            <h3>%{totalProgress}</h3>
                            <p>Genel İlerleme</p>
                        </div>
                        <div className="stat-box glass-card">
                            <FaTrophy className="stat-icon" />
                            <h3>%{averageQuizScore}</h3>
                            <p>Ortalama Skor</p>
                        </div>
                        <div className="stat-box glass-card">
                            <FaFire className="stat-icon" />
                            <h3>{progress.streak}</h3>
                            <p>Günlük Seri</p>
                        </div>
                        <div className="stat-box glass-card">
                            <FaCoins className="stat-icon" style={{ color: '#ffd700' }} />
                            <h3>{progress.coins}</h3>
                            <p>KodCoin</p>
                        </div>
                    </div>

                    {/* Achievements */}
                    <section className="achievements-section">
                        <h3>Başarılarım</h3>
                        <div className="achievements-grid">
                            {progress.achievements.length > 0 ? (
                                progress.achievements.map((achievement, index) => {
                                    const info = ACHIEVEMENT_INFO[achievement];
                                    return (
                                        <div key={index} className="achievement-card glass-card">
                                            <span className="achievement-icon">{info.icon}</span>
                                            <h4>{info.title}</h4>
                                            <p>{info.description}</p>
                                        </div>
                                    );
                                })
                            ) : (
                                <p className="no-achievements">Henüz başarı kazanmadın. Dersleri tamamlayarak başarılar kazan!</p>
                            )}
                        </div>
                    </section>

                    {/* Quiz History */}
                    <section className="quiz-history">
                        <h3>Test Geçmişi</h3>
                        <div className="quiz-list">
                            {Object.keys(progress.quizScores).length > 0 ? (
                                Object.entries(progress.quizScores).map(([lessonId, quizData]) => {
                                    const lesson = mockLessons.find(l => l.id === lessonId);
                                    return (
                                        <div key={lessonId} className="quiz-item glass-card">
                                            <div className="quiz-item-info">
                                                <h4>{lesson?.title}</h4>
                                                <p>{new Date(quizData.completedAt).toLocaleDateString('tr-TR')}</p>
                                            </div>
                                            <div className="quiz-item-score">
                                                <span className="score-badge">%{quizData.percentage}</span>
                                                <span className="score-detail">{quizData.score}/{quizData.totalQuestions}</span>
                                            </div>
                                        </div>
                                    );
                                })
                            ) : (
                                <p className="no-quizzes">Henüz test çözmedin.</p>
                            )}
                        </div>
                    </section>
                </div>
            </main>
        </div>
    );
};

export default ProfilePage;
