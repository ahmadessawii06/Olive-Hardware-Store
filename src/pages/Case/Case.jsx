import ProductList from "../../components/ProductList/ProductList";
import CategoryHero from "../CategoryHero";
import { navigationLabels } from "../../navigationLabels";
import artwork from "./assets/cases-hero-retouched.webp";

export default function Case() {
  return (
    <>
      <CategoryHero
        title={`${navigationLabels.case} (CASEs)`}
        description="Build your perfect setup with premium PC cases"
        productLabel={navigationLabels.case}
        artwork={artwork}
        artworkAlt="Three premium gaming PC cases with illuminated fans"
      />
      <ProductList apiURL="/api/cases.json" />
    </>
  );
}
