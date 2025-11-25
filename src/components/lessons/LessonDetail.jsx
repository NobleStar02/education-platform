import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProgress } from '../../contexts/ProgressContext';
import { mockLessons } from '../../data/mockLessons';
import { FaArrowLeft, FaArrowRight, FaPlay } from 'react-icons/fa';
import Button from '../common/Button';
import CodeBlock from './CodeBlock';
import './LessonDetail.css';

const LessonDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { progress, unlockLesson, completeLesson } = useProgress();
    const [currentStep, setCurrentStep] = useState(0);

    const lesson = mockLessons.find(l => l.id === parseInt(id));
    const isLocked = !progress.unlockedLessons.includes(parseInt(id));

    useEffect(() => {
        if (!lesson) {
            navigate('/lessons');
            return;
        }
        if (isLocked) {
            navigate('/lessons');
        }
    }, [lesson, isLocked, navigate]);

    if (!lesson) return null;

    const currentContent = lesson.content[currentStep];
    const isLastStep = currentStep === lesson.content.length - 1;
    const progressPercentage = ((currentStep + 1) / lesson.content.length) * 100;

    const handleNext = () => {
        if (currentStep < lesson.content.length - 1) {
            setCurrentStep(prev => prev + 1);
        } else {
            handleComplete();
        }
    };

    const handlePrevious = () => {
        if (currentStep > 0) {
            setCurrentStep(prev => prev - 1);
        }
    };

    const handleComplete = () => {
        completeLesson(lesson.id);
        const nextLessonId = lesson.id + 1;
        if (mockLessons.find(l => l.id === nextLessonId)) {
            unlockLesson(nextLessonId);
        }
        navigate(`/quiz/${lesson.id}`);
    };

    return (
        <div className="lesson-detail-page">
            {/* Header */}
            <header className="lesson-header glass-card">
                <div className="header-left">
                    <button className="back-btn" onClick={() => navigate('/lessons')}>
                        <FaArrowLeft />
                    </button>
                    <div className="lesson-title-info">
                        <h1>{lesson.title}</h1>
                        <span className="step-indicator">
                            Adım {currentStep + 1}/{lesson.content.length}
                        </span>
                    </div>
                </div>
                <div className="lesson-progress-container">
                    <div className="lesson-progress-bar">
                        <div
                            className="lesson-progress-fill"
                            style={{ width: `${progressPercentage}%` }}
                        ></div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="lesson-content-container">
                <div className="content-card glass-card animate-fadeIn">
                    <div className="step-content">
                        <h2>{currentContent.title}</h2>
                        <div className="explanation">
                            <p>{currentContent.explanation}</p>
                        </div>

                        {currentContent.code && (
                            <div className="code-section">
                                <div className="code-example">
                                    <CodeBlock code={currentContent.code} language={currentContent.language || 'javascript'} />
                                </div>

                                {currentContent.output && (
                                    <div className="code-output">
                                        <h4>▶️ Çıktı:</h4>
                                        <div className="output-preview" dangerouslySetInnerHTML={{ __html: currentContent.output }}></div>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                    <div className="lesson-controls">
                        <Button
                            variant="outline"
                            onClick={handlePrevious}
                            disabled={currentStep === 0}
                            icon={<FaArrowLeft />}
                        >
                            Önceki
                        </Button>

                        {isLastStep ? (
                            <Button
                                variant="primary"
                                onClick={handleComplete}
                                icon={<FaPlay />}
                            >
                                Teste Geç
                            </Button>
                        ) : (
                            <Button
                                variant="secondary"
                                onClick={handleNext}
                                icon={<FaArrowRight />}
                                iconPosition="right"
                            >
                                Sonraki
                            </Button>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default LessonDetail;
