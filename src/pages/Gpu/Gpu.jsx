import ProductList from "../../components/ProductList/ProductList";
import CategoryHero from "../CategoryHero";
import { navigationLabels } from "../../navigationLabels";
import artwork from "./assets/gpu-hero-retouched.webp";

export default function Gpu() {
  return (
    <>
      <CategoryHero
        title={`${navigationLabels.gpu} (GPUs)`}
        description="Unleash Next-Level Gaming, Creation, and AI Performance"
        productLabel={navigationLabels.gpu}
        artwork={artwork}
        artworkAlt="Triple-fan graphics card and GeForce RTX box framed by golden olive branches"
      />
      <ProductList apiURL="/api/gpus.json" />
    </>
  );
}
