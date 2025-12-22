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

      <ProductList apiURL="https://69456598ed253f51719b3e29.mockapi.io/api/gpus" />
    </>
  );
}

export default Gpu;
