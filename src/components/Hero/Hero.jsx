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
    <section className="relative flex flex-col lg:flex-row min-h-screen h-auto lg:h-screen bg-gradient-to-b from-[#f5f6ed] via-[#e8ecd8] via-40% to-[#6b7d4f33] to-90% overflow-hidden">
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

      <div className="relative z-10 flex flex-1 flex-col justify-center gap-5 px-6 sm:px-12 md:px-20 lg:pl-[180px] py-12 lg:py-0 leading-[1.1]">
        <h2 className="text-lg sm:text-xl md:text-2xl lg:text-[26px] font-semibold text-[#090909]">
          PC PARTS A-Z
        </h2>

        <div>
          <div className="flex items-center gap-3 sm:gap-5">
            <span className="text-5xl sm:text-6xl md:text-7xl lg:text-[100px] font-bold text-[#171717]">
              NEW
            </span>
            <Hand className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7" />
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[100px] font-bold text-[#171717]">
            Built for Gamers
          </h1>
          <p className="text-4xl sm:text-5xl md:text-6xl lg:text-[100px] font-bold text-[#171717]">
            Newest Gaming Hardware
          </p>
        </div>

        <button
          className="mt-6 sm:mt-8 lg:mt-[30px] flex h-14 sm:h-16 lg:h-[70px] w-full sm:w-[280px] lg:w-[310px] items-center justify-center gap-3 lg:gap-[15px] rounded-[75px] bg-[#6b7d4f] text-lg sm:text-xl lg:text-[22px] font-medium text-white hover:bg-[#5d6b47] transition-colors"
          onClick={scrollToPopular}
        >
          Latest Collection
          <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>
      </div>

      <div className="relative z-10 flex items-center justify-center flex-1 px-6 py-8 lg:py-0">
        <img
          src={pc}
          alt="Gaming PC"
          className="h-auto w-full max-w-[500px] sm:max-w-[600px] lg:w-[40vw] lg:max-w-[700px]"
        />
      </div>
    </section>
  );
}

export default Hero;
