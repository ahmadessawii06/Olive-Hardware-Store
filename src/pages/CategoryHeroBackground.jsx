import DotGrid from "../components/DotGrid/DotGrid";

export default function CategoryHeroBackground() {
  return (
    <div className="category-hero__background" aria-hidden="true">
      <DotGrid
        className="category-hero__dots"
        dotSize={5}
        gap={20}
        baseColor="#5d6b47"
        activeColor="#5d6b47"
        proximity={120}
        shockRadius={250}
        shockStrength={5}
        resistance={750}
        returnDuration={1.5}
      />
    </div>
  );
}
