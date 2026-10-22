import HeroSection from "../../components/HeroSection/HeroSection.jsx";
import CpuLogo from "../../../public/images/cpu/logo.png";
import ProductList from "../../components/ProductList/ProductList.jsx";

function Cpu() {
  return (
    <>
      <HeroSection
        brand="PC PARTS-Z"
        title="CPUS - PROCESSORS"
        subtitle="Powering Your Next Upgrade"
        image={CpuLogo}
        scrollToId="product-items"
      />
      <ProductList apiURL="/api/cpus.json" />
    </>
  );
}

export default Cpu;
