import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useProgress } from '../../contexts/ProgressContext';
import { FaCoins, FaCrown, FaCheck, FaArrowLeft, FaStar } from 'react-icons/fa';
import Button from '../common/Button';
import Toast from '../common/Toast';
import './StorePage.css';

const STORE_ITEMS = {
    coins: [
        {
            id: 'coins_small',
            name: 'Başlangıç Paketi',
            amount: 100,
            price: '₺29.99',
            icon: <FaCoins className="coin-icon small" />,
            popular: false
        },
        {
            id: 'coins_medium',
            name: 'Geliştirici Paketi',
            amount: 500,
            price: '₺99.99',
            icon: <FaCoins className="coin-icon medium" />,
            popular: true
        },
        {
            id: 'coins_large',
            name: 'Pro Paketi',
            amount: 1200,
            price: '₺199.99',
            icon: <FaCoins className="coin-icon large" />,
            popular: false
        }
    ],
    premium: [
        {
            id: 'premium_monthly',
            name: 'Aylık Premium',
            price: '₺49.99/ay',
            features: [
                'Sınırsız Can',
                'Reklamsız Deneyim',
                'Özel Rozetler',
                'Tüm Derslere Erken Erişim'
            ],
            popular: false
        },
        {
            id: 'premium_yearly',
            name: 'Yıllık Premium',
            price: '₺39.99/ay',
            billing: 'Yıllık ₺479.88',
            features: [
                'Sınırsız Can',
                'Reklamsız Deneyim',
                'Özel Rozetler',
                'Tüm Derslere Erken Erişim',
                '2 Ay Bedava'
            ],
            popular: true
        }
    ]
};

const StorePage = () => {
    const navigate = useNavigate();
    const { user } = useAuth();
    const { progress } = useProgress();
    const [toast, setToast] = useState(null);

    const handlePurchase = (item) => {
        if (item.id.startsWith('coins_')) {
            setToast({
                type: 'warning',
                message: `⚠️ Ödeme Sistemi Henüz Entegre Edilmedi!\n\n${item.name} - ${item.price}\n${item.amount} KodCoin\n\nÖdeme sistemi yakında eklenecektir.`
            });
        } else {
            setToast({
                type: 'warning',
                message: `⚠️ Ödeme Sistemi Henüz Entegre Edilmedi!\n\n${item.name} - ${item.price}\n\nPremium üyelik özellikleri:\n${item.features.map(f => `• ${f}`).join('\n')}\n\nÖdeme sistemi yakında eklenecektir.`
            });
        }
    };

    return (
        <div className="store-page">
            {toast && (
                <Toast
                    message={toast.message}
                    type={toast.type}
                    onClose={() => setToast(null)}
                />
            )}

            <header className="store-header">
                <div className="container">
                    <div className="header-content">
                        <Button variant="ghost" onClick={() => navigate(-1)} icon={<FaArrowLeft />}>
                            Geri Dön
                        </Button>
                        <h1>Mağaza</h1>
                        <div className="user-balance">
                            <FaCoins />
                            <span>{progress.coins}</span>
                        </div>
                    </div>
                </div>
            </header>

            <main className="store-main">
                <div className="container">
                    {/* Premium Section */}
                    <section className="store-section premium-section">
                        <div className="section-header">
                            <h2><FaCrown className="crown-icon" /> Premium'a Geç</h2>
                            <p>Sınırları kaldır ve daha hızlı öğren.</p>
                        </div>
                        <div className="premium-grid">
                            {STORE_ITEMS.premium.map((item) => (
                                <div key={item.id} className={`premium-card glass-card ${item.popular ? 'popular' : ''}`}>
                                    {item.popular && <div className="popular-badge">EN POPÜLER</div>}
                                    <h3>{item.name}</h3>
                                    <div className="price-tag">
                                        <span className="amount">{item.price}</span>
                                        {item.billing && <span className="billing">{item.billing}</span>}
                                    </div>
                                    <ul className="features-list">
                                        {item.features.map((feature, index) => (
                                            <li key={index}><FaCheck /> {feature}</li>
                                        ))}
                                    </ul>
                                    <Button
                                        variant={item.popular ? 'primary' : 'outline'}
                                        fullWidth
                                        onClick={() => handlePurchase(item)}
                                    >
                                        Seç
                                    </Button>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Coins Section */}
                    <section className="store-section coins-section">
                        <div className="section-header">
                            <h2><FaCoins className="coins-icon" /> KodCoin Al</h2>
                            <p>İpuçları ve özellikler için coin biriktir.</p>
                        </div>
                        <div className="coins-grid">
                            {STORE_ITEMS.coins.map((item) => (
                                <div key={item.id} className={`coin-card glass-card ${item.popular ? 'popular' : ''}`}>
                                    {item.popular && <div className="popular-badge"><FaStar /></div>}
                                    <div className="coin-visual">
                                        {item.icon}
                                    </div>
                                    <h3>{item.amount} KodCoin</h3>
                                    <p className="item-name">{item.name}</p>
                                    <Button
                                        variant="secondary"
                                        fullWidth
                                        onClick={() => handlePurchase(item)}
                                    >
                                        {item.price}
                                    </Button>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </main>
        </div>
    );
};

export default StorePage;
