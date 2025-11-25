import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { FaHome, FaSignOutAlt, FaCheck, FaCrown, FaRocket } from 'react-icons/fa';
import Button from '../common/Button';
import './SubscriptionPage.css';

const SubscriptionPage = () => {
    const navigate = useNavigate();
    const { signOut } = useAuth();

    const handleSignOut = async () => {
        try {
            await signOut();
            navigate('/');
        } catch (error) {
            console.error('Sign out error:', error);
        }
    };

    return (
        <div className="subscription-page">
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

            <main className="subscription-main">
                <div className="container">
                    {/* Page Header */}
                    <div className="page-header-section">
                        <h2>Premium'a Geç</h2>
                        <p>Tüm özelliklerin kilidini aç ve öğrenme deneyimini maksimize et!</p>
                    </div>

                    {/* Pricing Cards */}
                    <div className="pricing-grid">
                        {/* Free Plan */}
                        <div className="pricing-card glass-card">
                            <div className="plan-header">
                                <h3>Ücretsiz</h3>
                                <div className="plan-price">
                                    <span className="price">₺0</span>
                                    <span className="period">/ay</span>
                                </div>
                            </div>

                            <ul className="plan-features">
                                <li><FaCheck /> 3 Ücretsiz Ders</li>
                                <li><FaCheck /> Temel Testler</li>
                                <li><FaCheck /> İlerleme Takibi</li>
                                <li className="disabled">Tüm Derslere Erişim</li>
                                <li className="disabled">Reklamsız Deneyim</li>
                                <li className="disabled">Sertifika</li>
                            </ul>

                            <Button variant="secondary" disabled>
                                Mevcut Plan
                            </Button>
                        </div>

                        {/* Premium Plan */}
                        <div className="pricing-card glass-card premium">
                            <div className="popular-badge">
                                <FaCrown /> En Popüler
                            </div>

                            <div className="plan-header">
                                <h3>Premium</h3>
                                <div className="plan-price">
                                    <span className="price">₺49</span>
                                    <span className="period">/ay</span>
                                </div>
                            </div>

                            <ul className="plan-features">
                                <li><FaCheck /> Tüm Derslere Erişim</li>
                                <li><FaCheck /> Tüm Testler</li>
                                <li><FaCheck /> Reklamsız Deneyim</li>
                                <li><FaCheck /> Öncelikli Destek</li>
                                <li><FaCheck /> Sertifika</li>
                                <li><FaCheck /> Yeni İçeriklere Erken Erişim</li>
                            </ul>

                            <Button variant="primary" icon={<FaRocket />}>
                                Premium'a Geç
                            </Button>
                        </div>
                    </div>

                    {/* Payment Placeholder */}
                    <div className="payment-placeholder glass-card">
                        <h3>💳 Ödeme Sistemi</h3>
                        <p>
                            Ödeme entegrasyonu henüz aktif değil. Bu özellik mobil uygulama yayınlandığında
                            Stripe veya RevenueCat ile eklenecek.
                        </p>
                        <p className="note">
                            <strong>Not:</strong> Şu anda tüm dersler ücretsiz olarak kullanılabilir!
                        </p>
                    </div>

                    {/* Features Comparison */}
                    <div className="features-comparison">
                        <h3>Özellik Karşılaştırması</h3>
                        <table className="comparison-table">
                            <thead>
                                <tr>
                                    <th>Özellik</th>
                                    <th>Ücretsiz</th>
                                    <th>Premium</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Ders Sayısı</td>
                                    <td>3 Ders</td>
                                    <td>Sınırsız</td>
                                </tr>
                                <tr>
                                    <td>Test Sayısı</td>
                                    <td>Sınırlı</td>
                                    <td>Sınırsız</td>
                                </tr>
                                <tr>
                                    <td>Reklamlar</td>
                                    <td>Var</td>
                                    <td>Yok</td>
                                </tr>
                                <tr>
                                    <td>Sertifika</td>
                                    <td>-</td>
                                    <td>✓</td>
                                </tr>
                                <tr>
                                    <td>Öncelikli Destek</td>
                                    <td>-</td>
                                    <td>✓</td>
                                </tr>
                                <tr>
                                    <td>Yeni İçerik Erişimi</td>
                                    <td>-</td>
                                    <td>✓</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default SubscriptionPage;
