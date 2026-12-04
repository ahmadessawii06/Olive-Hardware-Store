import ProductList from "../../components/ProductList/ProductList";
import CategoryHero from "../CategoryHero";
import { navigationLabels } from "../../navigationLabels";
import artwork from "./assets/ram-hero-retouched.webp";

export default function Ram() {
  return (
    <>
      <CategoryHero
        title={`${navigationLabels.ram} (RAMs)`}
        description="Powering Your Next Upgrade"
        productLabel={navigationLabels.ram}
        artwork={artwork}
        artworkAlt="Three RGB-lit gaming memory modules"
      />
      <ProductList apiURL="/api/ram.json" />
    </>
  );
}
