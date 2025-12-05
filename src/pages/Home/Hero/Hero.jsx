import "./Hero.css";
import bg from "../../../assets/bg.png";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-overlay">
        {" "}
        <img src={bg} alt="background image image" style={{ width: "100%" }} />
      </div>
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            BUILD YOUR DREAM
            <span className="hero-title-highlight"> MACHINE</span>
          </h1>
          <p className="hero-description">
            اكتشف أحدث قطع الكمبيوتر والإكسسوارات من أفضل العلامات التجارية
          </p>
          <div className="hero-actions">
            <button className="btn-hero-primary">
              تصفح المنتجات
              <svg
                className="btn-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </button>
            <button className="btn-hero-secondary">
              <svg
                className="play-icon"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
              شاهد الفيديو
            </button>
          </div>
          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">500+</span>
              <span className="stat-label">منتج</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-number">1000+</span>
              <span className="stat-label">عميل سعيد</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-number">24/7</span>
              <span className="stat-label">دعم فني</span>
            </div>
          </div>
        </div>
        <div className="hero-image">
          <div className="pc-showcase">{/* ممكن نحط صورة هان بنشوف */}</div>
        </div>
      </div>

      <div className="scroll-indicator">
        <div className="mouse">
          <div className="wheel"></div>
        </div>
        <p className="scroll-text">مرر للأسفل</p>
      </div>
    </section>
  );
};

export default Hero;
