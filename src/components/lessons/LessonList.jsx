import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProgress } from '../../contexts/ProgressContext';
import { mockLessons } from '../../data/mockLessons';
import { FaLock, FaCheckCircle, FaPlay, FaSearch, FaHtml5, FaCss3Alt, FaJs, FaHome, FaSignOutAlt } from 'react-icons/fa';
import Button from '../common/Button';
import { useAuth } from '../../contexts/AuthContext';
import { DIFFICULTY_LABELS } from '../../utils/constants';
import './LessonList.css';

const LessonList = () => {
    const navigate = useNavigate();
    const { signOut } = useAuth();
    const { progress } = useProgress();
    const [filter, setFilter] = useState('all'); // all, html, css, javascript
    const [searchQuery, setSearchQuery] = useState('');

    const filteredLessons = mockLessons.filter(lesson => {
        const matchesCategory = filter === 'all' || lesson.category === filter;
        const matchesSearch = lesson.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            lesson.description.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    const getCategoryIcon = (category) => {
        switch (category) {
            case 'html': return <FaHtml5 className="category-icon html" />;
            case 'css': return <FaCss3Alt className="category-icon css" />;
            case 'javascript': return <FaJs className="category-icon js" />;
            default: return null;
        }
    };

    const handleSignOut = async () => {
        try {
            await signOut();
            navigate('/');
        } catch (error) {
            console.error('Sign out error:', error);
        }
    };

    return (
        <div className="lesson-list-page">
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
                            <Button variant="secondary" onClick={() => navigate('/profile')}>
                                Profil
                            </Button>
                            <Button variant="outline" onClick={handleSignOut} icon={<FaSignOutAlt />}>
                                Çıkış
                            </Button>
                        </nav>
                    </div>
                </div>
            </header>

            <main className="container">
                {/* Filters */}
                <div className="filters-section glass-card">
                    <div className="search-box">
                        <FaSearch />
                        <input
                            type="text"
                            placeholder="Ders ara..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                    <div className="category-filters">
                        <button
                            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                            onClick={() => setFilter('all')}
                        >
                            Tümü
                        </button>
                        <button
                            className={`filter-btn ${filter === 'html' ? 'active' : ''}`}
                            onClick={() => setFilter('html')}
                        >
                            <FaHtml5 /> HTML
                        </button>
                        <button
                            className={`filter-btn ${filter === 'css' ? 'active' : ''}`}
                            onClick={() => setFilter('css')}
                        >
                            <FaCss3Alt /> CSS
                        </button>
                        <button
                            className={`filter-btn ${filter === 'javascript' ? 'active' : ''}`}
                            onClick={() => setFilter('javascript')}
                        >
                            <FaJs /> JavaScript
                        </button>
                    </div>
                </div>

                {/* Lessons Grid */}
                <div className="lessons-grid">
                    {filteredLessons.map(lesson => {
                        const isUnlocked = progress.unlockedLessons.includes(lesson.id);
                        const isCompleted = progress.completedLessons.includes(lesson.id);
                        const quizScore = progress.quizScores[lesson.id]?.percentage;

                        return (
                            <div key={lesson.id} className={`lesson-card glass-card ${!isUnlocked ? 'locked' : ''}`}>
                                <div className="card-header">
                                    <span className={`badge badge-${lesson.difficulty}`}>
                                        {DIFFICULTY_LABELS[lesson.difficulty]}
                                    </span>
                                    {getCategoryIcon(lesson.category)}
                                </div>

                                <div className="card-content">
                                    <h3>{lesson.title}</h3>
                                    <p>{lesson.description}</p>

                                    <div className="lesson-meta">
                                        <span className="duration">{lesson.duration}</span>
                                        {quizScore && (
                                            <span className="score-badge">Test: %{quizScore}</span>
                                        )}
                                    </div>

                                    <div className="topics-list">
                                        {lesson.topics.slice(0, 3).map((topic, index) => (
                                            <span key={index} className="topic-tag">{topic}</span>
                                        ))}
                                    </div>
                                </div>

                                <div className="card-footer">
                                    {isUnlocked ? (
                                        <Button
                                            variant={isCompleted ? "outline" : "primary"}
                                            fullWidth
                                            onClick={() => navigate(`/lesson/${lesson.id}`)}
                                            icon={isCompleted ? <FaCheckCircle /> : <FaPlay />}
                                        >
                                            {isCompleted ? 'Tekrar Et' : 'Başla'}
                                        </Button>
                                    ) : (
                                        <Button
                                            variant="secondary"
                                            fullWidth
                                            disabled
                                            icon={<FaLock />}
                                        >
                                            Kilitli
                                        </Button>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </main>
        </div>
    );
};

export default LessonList;
