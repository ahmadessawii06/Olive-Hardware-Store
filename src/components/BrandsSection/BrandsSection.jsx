import { useEffect } from "react";
import { Link } from "react-router-dom";
import CategoryHero from "../../pages/CategoryHero";
import { navigationLabels } from "../../navigationLabels";
import oliveBrands from "./brands.json";
import "./olive-brands.css";

export default function BrandsSection() {
  const asset = (path) => "/olive-brands/assets/" + path;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <div className="olive-brands-intro">
        <CategoryHero
          title={navigationLabels.brands}
          description="Trusted names in gaming hardware and PC components"
          actionTarget="brand-cards"
          actionLabel="View all Brands"
          artwork={asset("hero-pc.png")}
          artworkAlt="Gaming PC, graphics card, processor and memory with warm gold lighting"
          artworkWidth={872}
          artworkHeight={440}
        />
      </div>
      <section className="olive-brands" id="brand-cards" aria-label="Top brand cards">
        <img className="olive-brands__background" src={asset('brands-background.png')} alt="" aria-hidden="true" width={1672} height={501} />
        <ul className="olive-brands__grid" aria-label="Shop by brand">
          {oliveBrands.map((brand) => (
            <li
              key={brand.slug}
              className="olive-brands__item"
              style={{
                "--ob-x": `${brand.x / 1672 * 100}%`,
                "--ob-y": `${(brand.y - 440) / 501 * 100}%`,
                "--ob-w": `${brand.w / 1672 * 100}%`,
                "--ob-h": `${brand.h / 501 * 100}%`,
              }}
            >
              <Link className="olive-brands__link" to={`/brands/${brand.slug}`} aria-label={`Shop ${brand.name}`}>
                <img src={asset(`cards/${brand.slug}.png`)} alt="" width={brand.w} height={brand.h} />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
