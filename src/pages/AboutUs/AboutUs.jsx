import { useEffect } from "react";
import { Link } from "react-router-dom";
import "./about-us.css";

const base = import.meta.env.BASE_URL;
const asset = (name) => base + "olive-about/assets/" + name;

export default function AboutUs() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <main className="olive-about" lang="en">
      <section className="oa-hero" aria-labelledby="oa-title">
        <div className="oa-hero-inner">
          <div className="oa-hero-copy">
            <p className="oa-eyebrow">ABOUT OLIVE</p>
            <h1 id="oa-title">We Build the Best<br />Experience for<br />Gamers and<br />PC Enthusiasts</h1>
            <p>OLIVE delivers high-performance components, expertly curated builds, and a shopping experience designed for modern gamers, creators, and tech lovers.</p>
            <Link to="/#popular-section" className="oa-cta">Explore Our Collection <img src={asset("arrow.svg")} alt="" /></Link>
          </div>
          <img src={asset("hero-pc.png")} alt="Premium white gaming PC with gold lighting and olive branches" className="oa-hero-photo" width="397" height="345" fetchPriority="high" />
        </div>
      </section>
      <div className="oa-main">
        <div className="oa-content">
          <section className="oa-story" aria-labelledby="oa-story-title">
            <h2 id="oa-story-title" className="oa-section-title">Our Story</h2>
            <div className="oa-story-card">
              <img src={asset("story-processor.png")} alt="AMD Ryzen processor seated on a motherboard" className="oa-story-photo" width="439" height="166" />
              <p className="oa-story-copy">OLIVE is a specialized gaming hardware and PC components company focused on bringing premium performance, trusted products, and a true passion for technology to every customer.</p>
            </div>
          </section>
          <section className="oa-benefits" aria-labelledby="oa-benefits-title">
            <h2 id="oa-benefits-title" className="oa-section-title">Why Choose OLIVE?</h2>
            <div className="oa-grid">
              <article className="oa-feature">
                <img src={asset("performance-art.png")} alt="" className="oa-feature-art" />
                <h3>Powerful Performance</h3>
                <p>Top-tier components from leading brands for smooth gaming and serious creative work.</p>
              </article>
              <article className="oa-feature">
                <img src={asset("genuine-art.png")} alt="" className="oa-feature-art" />
                <h3>Genuine Products</h3>
                <p>100% authentic hardware with reliable warranties and trusted sourcing.</p>
              </article>
              <article className="oa-feature">
                <img src={asset("prices-art.png")} alt="" className="oa-feature-art" />
                <h3>Competitive Prices</h3>
                <p>Excellent value, ongoing deals, and carefully selected products for every budget.</p>
              </article>
              <article className="oa-feature">
                <img src={asset("assembly-art.png")} alt="" className="oa-feature-art" />
                <h3>Expert Assembly</h3>
                <p>Professionally built custom PCs with strong attention to quality, cooling, and cable management.</p>
              </article>
              <article className="oa-feature">
                <img src={asset("shipping-art.png")} alt="" className="oa-feature-art" />
                <h3>Fast Shipping</h3>
                <p>Quick, secure delivery with careful packaging and order tracking.</p>
              </article>
              <article className="oa-feature">
                <img src={asset("support-art.png")} alt="" className="oa-feature-art" />
                <h3>Technical Support</h3>
                <p>Friendly, knowledgeable support to help you choose the right parts and solve issues fast.</p>
              </article>
            </div>
          </section>
        </div>
        <section className="oa-purpose" aria-label="Our mission and vision">
          <article className="oa-purpose-card">
            <img src={asset("mission-icon.png")} alt="" />
            <h3>Our Mission</h3>
            <p>To empower gamers and creators with reliable, high-performance components and a seamless buying experience.</p>
          </article>
          <article className="oa-purpose-card">
            <img src={asset("vision-icon.png")} alt="" />
            <h3>Our Vision</h3>
            <p>To become the go-to destination for gaming hardware and performance PC builds in the region.</p>
          </article>
        </section>
      </div>
    </main>
  );
}
