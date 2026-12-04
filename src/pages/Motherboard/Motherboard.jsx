import ProductList from "../../components/ProductList/ProductList";
import { catalogUrls } from "../../catalog";
import { navigationLabels } from "../../navigationLabels";
import CategoryHero from "../CategoryHero";
import artwork from "./motherboards-hero.webp";
import "./motherboard.css";

export default function Motherboard() {
  return (
    <>
      <div className="motherboard-intro">
        <CategoryHero
          title={navigationLabels.motherboard}
          description="Build your PC around the right motherboard for Intel or AMD."
          productLabel={navigationLabels.motherboard}
          artwork={artwork}
          artworkAlt="Three motherboards on an olive and gold background"
        />
      </div>
      <ProductList apiURL={catalogUrls.motherboard} category="motherboard" />
    </>
  );
}
