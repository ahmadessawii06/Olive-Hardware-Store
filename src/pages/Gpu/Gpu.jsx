import HeroSection from "../../components/HeroSection/HeroSection";
import GpuLogo from "../../../public/images/gpu/logo.png";
import ProductList from "../../components/ProductList/ProductList";

function Gpu() {
  return (
    <>
      <HeroSection
        brand="PC PARTS-Z"
        title="GPUs - Graphics Cards"
        subtitle="Powering Your Next Upgrade"
        image={GpuLogo}
        scrollToId="product-items"
      />

      <ProductList apiURL="https://olive-hardware-store.free.beeceptor.com/gpus" />
    </>
  );
}

export default Gpu;
