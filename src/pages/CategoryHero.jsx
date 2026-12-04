import { useId } from "react";
import CategoryHeroActions from "./CategoryHeroActions";
import CategoryHeroBackground from "./CategoryHeroBackground";
import "./category-hero.css";

export default function CategoryHero({
  title, description, productLabel, actionTarget, actionLabel, artwork, artworkAlt,
  artworkWidth = 1774, artworkHeight = 887,
}) {
  const titleId = useId();

  return (
    <section className="category-hero" aria-labelledby={titleId} dir="ltr">
      <CategoryHeroBackground />
      <div className="category-hero__copy">
        <span className="category-hero__rule" aria-hidden="true" />
        <h1 id={titleId}>{title}</h1>
        <p>{description}</p>
        <CategoryHeroActions productLabel={productLabel} targetId={actionTarget} primaryLabel={actionLabel} />
      </div>
      <div className="category-hero__art">
        <div className="category-hero__scene">
          <img src={artwork} alt={artworkAlt} width={artworkWidth} height={artworkHeight} fetchPriority="high" />
        </div>
      </div>
    </section>
  );
}
