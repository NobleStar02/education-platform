import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getQuizByLessonId } from '../../data/mockQuizzes';
import { getLessonById } from '../../data/mockLessons';
import { useProgress } from '../../contexts/ProgressContext';
import { FaCheckCircle, FaTimesCircle, FaTrophy, FaArrowRight } from 'react-icons/fa';
import Button from '../common/Button';
import './QuizPage.css';

const QuizPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { saveQuizScore, unlockLesson } = useProgress();
    const [quiz, setQuiz] = useState(null);
    const [lesson, setLesson] = useState(null);
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [selectedAnswers, setSelectedAnswers] = useState({});
    const [showResults, setShowResults] = useState(false);
    const [score, setScore] = useState(0);

    useEffect(() => {
        const quizData = getQuizByLessonId(id);
        const lessonData = getLessonById(id);
        if (quizData && lessonData) {
            setQuiz(quizData);
            setLesson(lessonData);
        } else {
            navigate('/lessons');
        }
    }, [id, navigate]);

    if (!quiz || !lesson) {
        return <div className="loading">Yükleniyor...</div>;
    }

    const handleAnswerSelect = (questionId, answerIndex) => {
        setSelectedAnswers({
            ...selectedAnswers,
            [questionId]: answerIndex
        });
    };

    const handleNext = () => {
        if (currentQuestion < quiz.questions.length - 1) {
            setCurrentQuestion(currentQuestion + 1);
        } else {
            calculateScore();
        }
    };

    const handlePrevious = () => {
        if (currentQuestion > 0) {
            setCurrentQuestion(currentQuestion - 1);
        }
    };

    const calculateScore = () => {
        let correctCount = 0;
        quiz.questions.forEach(question => {
            if (selectedAnswers[question.id] === question.correctAnswer) {
                correctCount++;
            }
        });
        setScore(correctCount);
        saveQuizScore(id, correctCount, quiz.questions.length);

        // Unlock next lesson if score is good
        if (correctCount >= quiz.questions.length * 0.7) {
            const nextLessonIndex = parseInt(id.split('-')[1]) + 1;
            unlockLesson(`lesson-${nextLessonIndex}`);
        }

        setShowResults(true);
    };

    const currentQ = quiz.questions[currentQuestion];
    const isAnswered = selectedAnswers[currentQ.id] !== undefined;
    const percentage = Math.round((score / quiz.questions.length) * 100);

    if (showResults) {
        return (
            <div className="quiz-page">
                <div className="quiz-container">
                    <div className="quiz-results glass-card">
                        <div className="results-header">
                            <FaTrophy className="trophy-icon" />
                            <h1>Test Tamamlandı!</h1>
                        </div>

                        <div className="score-display">
                            <div className="score-circle">
                                <span className="score-percentage">%{percentage}</span>
                                <span className="score-text">{score}/{quiz.questions.length}</span>
                            </div>
                        </div>

                        <div className="score-message">
                            {percentage >= 90 ? (
                                <p className="excellent">🎉 Mükemmel! Konuyu harika kavramışsın!</p>
                            ) : percentage >= 70 ? (
                                <p className="good">👍 İyi iş! Başarılı bir performans!</p>
                            ) : (
                                <p className="needs-improvement">📚 Dersi tekrar gözden geçirmelisin.</p>
                            )}
                        </div>

                        <div className="results-breakdown">
                            <h3>Soru Detayları</h3>
                            {quiz.questions.map((question, index) => {
                                const userAnswer = selectedAnswers[question.id];
                                const isCorrect = userAnswer === question.correctAnswer;

                                return (
                                    <div key={question.id} className={`question-result ${isCorrect ? 'correct' : 'incorrect'}`}>
                                        <div className="question-result-header">
                                            {isCorrect ? <FaCheckCircle /> : <FaTimesCircle />}
                                            <span>Soru {index + 1}</span>
                                        </div>
                                        <p className="question-text">{question.question}</p>
                                        <p className="explanation">{question.explanation}</p>
                                    </div>
                                );
                            })}
                        </div>

                        <div className="results-actions">
                            <Button variant="secondary" onClick={() => navigate(`/lesson/${id}`)}>
                                Dersi Tekrar İncele
                            </Button>
                            <Button variant="primary" onClick={() => navigate('/lessons')} icon={<FaArrowRight />}>
                                Derslere Dön
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="quiz-page">
            <div className="quiz-container">
                {/* Progress */}
                <div className="quiz-progress">
                    <div className="progress-bar">
                        <div
                            className="progress-bar-fill"
                            style={{ width: `${((currentQuestion + 1) / quiz.questions.length) * 100}%` }}
                        ></div>
                    </div>
                    <span className="progress-text">
                        Soru {currentQuestion + 1} / {quiz.questions.length}
                    </span>
                </div>

                {/* Question */}
                <div className="question-card glass-card">
                    <h2 className="question-title">Soru {currentQuestion + 1}</h2>
                    <p className="question-text">{currentQ.question}</p>

                    {/* Options */}
                    <div className="options-list">
                        {currentQ.options.map((option, index) => (
                            <button
                                key={index}
                                className={`option-btn ${selectedAnswers[currentQ.id] === index ? 'selected' : ''}`}
                                onClick={() => handleAnswerSelect(currentQ.id, index)}
                            >
                                <span className="option-letter">{String.fromCharCode(65 + index)}</span>
                                <span className="option-text">{option}</span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Navigation */}
                <div className="quiz-navigation">
                    <Button
                        variant="secondary"
                        onClick={handlePrevious}
                        disabled={currentQuestion === 0}
                    >
                        Önceki Soru
                    </Button>

                    <Button
                        variant="primary"
                        onClick={handleNext}
                        disabled={!isAnswered}
                        icon={<FaArrowRight />}
                    >
                        {currentQuestion === quiz.questions.length - 1 ? 'Testi Bitir' : 'Sonraki Soru'}
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default QuizPage;
