import { useEffect } from 'react';
import { FaTimes, FaExclamationTriangle, FaInfoCircle, FaCheckCircle } from 'react-icons/fa';
import './Toast.css';

const Toast = ({ message, type = 'info', onClose, duration = 5000 }) => {
    useEffect(() => {
        if (duration > 0) {
            const timer = setTimeout(() => {
                onClose();
            }, duration);
            return () => clearTimeout(timer);
        }
    }, [duration, onClose]);

    const icons = {
        warning: <FaExclamationTriangle />,
        info: <FaInfoCircle />,
        success: <FaCheckCircle />
    };

    return (
        <div className={`toast toast-${type} animate-slideIn`}>
            <div className="toast-icon">
                {icons[type]}
            </div>
            <div className="toast-content">
                {message}
            </div>
            <button className="toast-close" onClick={onClose}>
                <FaTimes />
            </button>
        </div>
    );
};

export default Toast;
