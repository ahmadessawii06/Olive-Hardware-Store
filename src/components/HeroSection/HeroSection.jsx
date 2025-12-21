import "./HeroSection.css";

export default function HeroSection({
  brand,
  title,
  subtitle,
  image,
  scrollToId,
}) {
  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-left">
          <span className="hero-brand">{brand}</span>

          <h1 className="hero-title">{title}</h1>

          <p className="hero-subtitle">{subtitle}</p>

          <div className="hero-actions">
            <a href={`#${scrollToId}`} className="hero-btn">
              Latest Collection →
            </a>

            <a href={`#${scrollToId}`} className="hero-link">
              View all CPUs
            </a>
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-image-box">
            <img src={image} alt={title} />
          </div>
        </div>
      </div>
    </section>
  );
}
