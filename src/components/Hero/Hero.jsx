import React from "react";
import "./Hero.css";
import { Hand, ArrowRight } from "lucide-react";
import pc from "../../assets/pc.png";

function Hero() {
  const scrollToPopular = () => {
    document
      .getElementById("popular-section")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="hero">
      <div className="hero-left">
        <h2 className="hero-brand">PC PARTS A-Z</h2>

        <div className="hero-headline">
          <div className="hero-hand-icon">
            <span>NEW</span>
            <Hand size={28} />
          </div>

          <h1>Built for Gamers</h1>
          <p className="hero-sub">Newest Gaming Hardware</p>
        </div>

        <button className="hero-latest-btn" onClick={scrollToPopular}>
          Latest Collection
          <ArrowRight size={22} />
        </button>
      </div>

      <div className="hero-right">
        <img src={pc} alt="Gaming PC" />
      </div>
    </section>
  );
}

export default Hero;
