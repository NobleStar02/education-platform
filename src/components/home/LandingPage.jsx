import { useNavigate } from 'react-router-dom';
import { FaCode, FaRocket, FaTrophy, FaGamepad } from 'react-icons/fa';
import Button from '../common/Button';
import './LandingPage.css';

const LandingPage = () => {
    const navigate = useNavigate();

    return (
        <div className="landing-page">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="hero-background">
                    <div className="gradient-orb orb-1"></div>
                    <div className="gradient-orb orb-2"></div>
                    <div className="gradient-orb orb-3"></div>
                </div>

                <div className="container hero-content">
                    <div className="hero-text animate-fadeIn">
                        <h1 className="hero-title">
                            Kodlamayı <span className="highlight">Oyun Gibi</span> Öğren
                        </h1>
                        <p className="hero-subtitle">
                            İnteraktif dersler, eğlenceli testler ve adım adım ilerleyen bir sistemle
                            JavaScript'i en etkili şekilde öğrenin.
                        </p>
                        <div className="hero-buttons">
                            <Button
                                variant="primary"
                                size="lg"
                                onClick={() => navigate('/login')}
                                icon={<FaRocket />}
                            >
                                Hemen Başla
                            </Button>
                            <Button
                                variant="outline"
                                size="lg"
                                onClick={() => document.getElementById('features').scrollIntoView({ behavior: 'smooth' })}
                            >
                                Nasıl Çalışır?
                            </Button>
                        </div>
                    </div>

                    <div className="hero-visual animate-float">
                        <div className="code-window glass-card">
                            <div className="code-header">
                                <div className="code-dots">
                                    <span className="dot dot-red"></span>
                                    <span className="dot dot-yellow"></span>
                                    <span className="dot dot-green"></span>
                                </div>
                                <span className="code-title">app.js</span>
                            </div>
                            <div className="code-content">
                                <pre><code>{`function ogren() {
  const hedef = "JavaScript";
  const yontem = "Eğlenceli";
  
  return \`\${hedef}'i \${yontem} öğren!\`;
}

console.log(ogren());
// "JavaScript'i Eğlenceli öğren!"`}</code></pre>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section id="features" className="features-section">
                <div className="container">
                    <h2 className="section-title text-center">Neden Bizi Seçmelisiniz?</h2>
                    <p className="section-subtitle text-center">
                        Modern öğrenme metodları ile kodlama yolculuğunuza başlayın
                    </p>

                    <div className="features-grid">
                        <div className="feature-card glass-card animate-slideInLeft">
                            <div className="feature-icon">
                                <FaGamepad />
                            </div>
                            <h3>Oyunlaştırılmış Öğrenme</h3>
                            <p>
                                Sıkıcı ders notları değil! Oyun gibi eğlenceli, interaktif derslerle
                                öğrenin. Her adımda başarı hissedin.
                            </p>
                        </div>

                        <div className="feature-card glass-card animate-slideInLeft" style={{ animationDelay: '0.1s' }}>
                            <div className="feature-icon">
                                <FaCode />
                            </div>
                            <h3>Canlı Kod Örnekleri</h3>
                            <p>
                                Her konsepti gerçek kod örnekleriyle öğrenin. Kopyalayın, yapıştırın,
                                deneyin ve anlayın.
                            </p>
                        </div>

                        <div className="feature-card glass-card animate-slideInLeft" style={{ animationDelay: '0.2s' }}>
                            <div className="feature-icon">
                                <FaTrophy />
                            </div>
                            <h3>Başarı Rozetleri</h3>
                            <p>
                                Her tamamlanan ders ve başarılı test için rozetler kazanın.
                                İlerlemenizi takip edin.
                            </p>
                        </div>

                        <div className="feature-card glass-card animate-slideInLeft" style={{ animationDelay: '0.3s' }}>
                            <div className="feature-icon">
                                <FaRocket />
                            </div>
                            <h3>Adım Adım İlerleme</h3>
                            <p>
                                Kolaydan zora, temellerden ileri seviyeye. Kendi hızınızda ilerleyin,
                                hiçbir adımı atlama yın.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* How It Works Section */}
            <section className="how-it-works-section">
                <div className="container">
                    <h2 className="section-title text-center">Nasıl Çalışır?</h2>

                    <div className="steps-container">
                        <div className="step">
                            <div className="step-number">1</div>
                            <h3>Kayıt Ol</h3>
                            <p>Google hesabınla hızlıca giriş yap</p>
                        </div>

                        <div className="step-arrow">→</div>

                        <div className="step">
                            <div className="step-number">2</div>
                            <h3>Ders Seç</h3>
                            <p>Seviyene uygun dersi seç ve başla</p>
                        </div>

                        <div className="step-arrow">→</div>

                        <div className="step">
                            <div className="step-number">3</div>
                            <h3>Öğren</h3>
                            <p>İnteraktif derslerle pratik yap</p>
                        </div>

                        <div className="step-arrow">→</div>

                        <div className="step">
                            <div className="step-number">4</div>
                            <h3>Test Ol</h3>
                            <p>Öğrendiklerini testlerle pekiştir</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="container text-center">
                    <h2 className="cta-title">Kodlama Yolculuğuna Başlamaya Hazır Mısın?</h2>
                    <p className="cta-subtitle">
                        Binlerce öğrenci gibi sen de JavaScript'i eğlenceli bir şekilde öğrenmeye başla!
                    </p>
                    <Button
                        variant="primary"
                        size="lg"
                        onClick={() => navigate('/login')}
                        icon={<FaRocket />}
                    >
                        Ücretsiz Başla
                    </Button>
                </div>
            </section>

            {/* Footer */}
            <footer className="landing-footer">
                <div className="container">
                    <p>&copy; 2025 Kodlama Eğitim Platformu. Tüm hakları saklıdır.</p>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;
