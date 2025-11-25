import { useState, useEffect } from 'react';
import { FaCoins, FaTimes, FaPlay } from 'react-icons/fa';
import Button from '../common/Button';
import './AdWatchModal.css';

const AdWatchModal = ({ isOpen, onClose, onAdComplete }) => {
    const [isWatching, setIsWatching] = useState(false);
    const [countdown, setCountdown] = useState(30);
    const [isCompleted, setIsCompleted] = useState(false);

    useEffect(() => {
        if (isWatching && countdown > 0) {
            const timer = setTimeout(() => {
                setCountdown(countdown - 1);
            }, 1000);
            return () => clearTimeout(timer);
        } else if (isWatching && countdown === 0) {
            setIsCompleted(true);
            setTimeout(() => {
                onAdComplete();
                handleClose();
            }, 2000);
        }
    }, [isWatching, countdown, onAdComplete]);

    const handleStartWatching = () => {
        setIsWatching(true);
    };

    const handleClose = () => {
        setIsWatching(false);
        setCountdown(30);
        setIsCompleted(false);
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="ad-modal-overlay" onClick={isWatching ? null : handleClose}>
            <div className="ad-modal-content glass-card" onClick={(e) => e.stopPropagation()}>
                {!isWatching && !isCompleted && (
                    <>
                        <button className="close-btn" onClick={handleClose}>
                            <FaTimes />
                        </button>
                        <div className="ad-modal-header">
                            <FaCoins className="coin-icon-large" />
                            <h2>Reklam İzle ve Coin Kazan</h2>
                            <p>30 saniyelik reklam izleyerek 25 coin kazanabilirsin!</p>
                        </div>
                        <div className="ad-modal-body">
                            <div className="reward-display">
                                <span className="reward-amount">+25</span>
                                <FaCoins className="reward-icon" />
                            </div>
                            <Button
                                variant="primary"
                                size="lg"
                                fullWidth
                                onClick={handleStartWatching}
                                icon={<FaPlay />}
                            >
                                Reklam İzlemeye Başla
                            </Button>
                        </div>
                    </>
                )}

                {isWatching && !isCompleted && (
                    <div className="ad-watching">
                        <div className="ad-placeholder">
                            <div className="ad-animation">
                                <div className="pulse-ring"></div>
                                <div className="pulse-ring delay-1"></div>
                                <div className="pulse-ring delay-2"></div>
                                <FaPlay className="play-icon" />
                            </div>
                            <h3>Reklam İzleniyor...</h3>
                            <div className="countdown-display">
                                <span className="countdown-number">{countdown}</span>
                                <span className="countdown-label">saniye</span>
                            </div>
                        </div>
                        <div className="progress-bar-container">
                            <div
                                className="progress-bar-fill"
                                style={{ width: `${((30 - countdown) / 30) * 100}%` }}
                            ></div>
                        </div>
                        <p className="ad-note">Lütfen reklamı sonuna kadar izleyin</p>
                    </div>
                )}

                {isCompleted && (
                    <div className="ad-completed">
                        <div className="success-animation">
                            <div className="checkmark-circle">
                                <div className="checkmark"></div>
                            </div>
                        </div>
                        <h2>Tebrikler! 🎉</h2>
                        <div className="reward-earned">
                            <span className="earned-amount">+25</span>
                            <FaCoins className="earned-icon" />
                        </div>
                        <p>Coin kazandınız!</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdWatchModal;
