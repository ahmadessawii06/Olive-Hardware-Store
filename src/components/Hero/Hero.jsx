import React from "react";
import { Hand, ArrowRight } from "lucide-react";
import pc from "../../assets/pc.png";
import DotGrid from "../DotGrid/DotGrid";

function Hero() {
  const scrollToPopular = () => {
    document
      .getElementById("popular-section")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative flex h-screen bg-gradient-to-b from-[#f5f6ed] via-[#e8ecd8] via-40% to-[#6b7d4f33] to-90% overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-20">
        <DotGrid
          dotSize={10}
          gap={15}
          baseColor="#5d6b47"
          activeColor="#5d6b47"
          proximity={120}
          shockRadius={250}
          shockStrength={5}
          resistance={750}
          returnDuration={1.5}
        />
      </div>

      <div className="relative z-10 flex flex-1 flex-col justify-center gap-5 pl-[180px] leading-[1.1]">
        <h2 className="text-[26px] font-semibold text-[#090909]">
          PC PARTS A-Z
        </h2>

        <div>
          <div className="flex items-center gap-5">
            <span className="text-[100px] font-bold text-[#171717]">NEW</span>
            <Hand size={28} />
          </div>

          <h1 className="text-[100px] font-bold text-[#171717]">
            Built for Gamers
          </h1>
          <p className="text-[100px] font-bold text-[#171717]">
            Newest Gaming Hardware
          </p>
        </div>

        <button
          className="mt-[30px] flex h-[70px] w-[310px] items-center justify-center gap-[15px] rounded-[75px] bg-[#6b7d4f] text-[22px] font-medium text-white hover:bg-[#5d6b47] transition-colors"
          onClick={scrollToPopular}
        >
          Latest Collection
          <ArrowRight size={22} />
        </button>
      </div>

      <div className="relative z-10 flex flex-1 items-center justify-center">
        <img
          src={pc}
          alt="Gaming PC"
          className="h-auto w-[40vw] max-w-[700px]"
        />
      </div>
    </section>
  );
}

export default Hero;
