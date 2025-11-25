import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { FaGoogle, FaApple, FaEnvelope, FaLock, FaUser, FaRocket } from 'react-icons/fa';
import Button from '../common/Button';
import './LoginPage.css';

const LoginPage = () => {
    const navigate = useNavigate();
    const { signInWithGoogle, signInWithApple, login, signup, loginAsGuest, error } = useAuth();
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [authError, setAuthError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setAuthError('');
        setLoading(true);

        try {
            if (isLogin) {
                await login(email, password);
            } else {
                await signup(email, password);
            }
            navigate('/dashboard');
        } catch (err) {
            setAuthError(err.message || 'Bir hata oluştu. Lütfen tekrar deneyin.');
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleSignIn = async () => {
        try {
            setLoading(true);
            await signInWithGoogle();
            navigate('/dashboard');
        } catch (error) {
            setAuthError('Google ile giriş yapılırken bir hata oluştu.');
        } finally {
            setLoading(false);
        }
    };

    const handleAppleSignIn = async () => {
        try {
            setLoading(true);
            await signInWithApple();
            navigate('/dashboard');
        } catch (error) {
            setAuthError('Apple ile giriş yapılırken bir hata oluştu.');
        } finally {
            setLoading(false);
        }
    };

    const handleGuestLogin = () => {
        loginAsGuest();
        navigate('/dashboard');
    };

    return (
        <div className="login-page">
            <div className="login-container">
                {/* Left Side - Hero */}
                <div className="login-hero glass-card">
                    <div className="hero-content">
                        <h1>Kodlama Yolculuğuna Başla</h1>
                        <div className="hero-stats">
                            <div className="stat-item">
                                <span className="stat-number">6+</span>
                                <span className="stat-label">İnteraktif Ders</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-number">30+</span>
                                <span className="stat-label">Test Sorusu</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-number">∞</span>
                                <span className="stat-label">Sınırsız Erişim</span>
                            </div>
                        </div>
                    </div>
                    <div className="hero-decoration">
                        <div className="code-window">
                            <div className="window-header">
                                <span className="dot red"></span>
                                <span className="dot yellow"></span>
                                <span className="dot green"></span>
                            </div>
                            <pre>
                                <code>
                                    <span className="keyword">const</span> <span className="variable">future</span> = <span className="keyword">await</span> <span className="function">learnToCode</span>();{'\n'}
                                    <span className="function">console</span>.<span className="method">log</span>(<span className="string">"Hello World!"</span>);
                                </code>
                            </pre>
                        </div>
                    </div>
                </div>

                {/* Right Side - Form */}
                <div className="login-form-container glass-card">
                    <div className="form-header">
                        <h2>{isLogin ? 'Hoş Geldin! 👋' : 'Hesap Oluştur 🚀'}</h2>
                        <p>
                            {isLogin
                                ? 'Kaldığın yerden devam etmek için giriş yap.'
                                : 'Hemen aramıza katıl ve öğrenmeye başla.'}
                        </p>
                    </div>

                    {(error || authError) && (
                        <div className="error-message">
                            {authError || error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="auth-form">
                        <div className="form-group">
                            <div className="input-icon">
                                <FaEnvelope />
                            </div>
                            <input
                                type="email"
                                placeholder="E-posta Adresi"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <div className="input-icon">
                                <FaLock />
                            </div>
                            <input
                                type="password"
                                placeholder="Şifre"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                minLength={6}
                            />
                        </div>

                        <Button
                            variant="primary"
                            type="submit"
                            disabled={loading}
                            className="submit-btn"
                        >
                            {loading ? 'İşleniyor...' : (isLogin ? 'Giriş Yap' : 'Kayıt Ol')}
                        </Button>
                    </form>

                    <div className="divider">
                        <span>veya</span>
                    </div>

                    <div className="social-login">
                        <button className="social-btn google" onClick={handleGoogleSignIn} disabled={loading}>
                            <FaGoogle /> Google ile {isLogin ? 'Giriş' : 'Kayıt'}
                        </button>
                        <button className="social-btn apple" onClick={handleAppleSignIn} disabled={loading}>
                            <FaApple /> Apple ile {isLogin ? 'Giriş' : 'Kayıt'}
                        </button>
                    </div>

                    <Button
                        variant="outline"
                        onClick={handleGuestLogin}
                        icon={<FaRocket />}
                        fullWidth
                        className="demo-btn"
                    >
                        Test Hesabı ile Giriş Yap (Demo)
                    </Button>

                    <div className="toggle-form">
                        {isLogin ? 'Hesabın yok mu? ' : 'Zaten hesabın var mı? '}
                        <span className="toggle-link" onClick={() => setIsLogin(!isLogin)}>
                            {isLogin ? 'Hemen Kayıt Ol' : 'Giriş Yap'}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
