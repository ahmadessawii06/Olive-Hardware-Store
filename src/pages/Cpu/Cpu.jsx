import ProductList from "../../components/ProductList/ProductList";
import CategoryHero from "../CategoryHero";
import { navigationLabels } from "../../navigationLabels";
import artwork from "./assets/processors-hero-retouched.webp";

export default function Cpu() {
  return (
    <>
      <CategoryHero
        title={`${navigationLabels.cpu} (CPUs)`}
        description="Intel & AMD processors for gaming, productivity, and more"
        productLabel={navigationLabels.cpu}
        artwork={artwork}
        artworkAlt="Intel Core i9 and AMD Ryzen 9 processors with their retail boxes"
      />
      <ProductList apiURL="/api/cpus.json" />
    </>
  );
}
