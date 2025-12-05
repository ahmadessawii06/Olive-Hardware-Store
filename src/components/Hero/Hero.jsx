import React from "react";
import "./Hero.css";
import { BugOffIcon, Hand } from "lucide-react";
import { ArrowRight } from "lucide-react";
import pc from "../../assets/pc.png";

function Hero() {
  return (
    <div className="hero">
      <div className="hero-left">
        <h2>PC PARTS A-Z</h2>
        <div>
          <div className="hero-hand-icon">
            <p>new</p>
            <Hand size={28} />
          </div>
          <p>built for gamers</p>
          <div>Newest Gaming Hardware</div>
        </div>
        <div className="hero-latest-btn">
          <div>Latest Collection</div>
          <ArrowRight size={23} />
        </div>
      </div>
      <div className="hero-right">
        <img src={pc} alt="" />
      </div>
    </div>
  );
}

export default Hero;
