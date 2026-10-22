import HeroSection from "../../components/HeroSection/HeroSection";
import RamLogo from "../../../public/images/ram/logo.png";
import ProductList from "../../components/ProductList/ProductList";

function Ram() {
  return (
    <>
      <HeroSection
        brand="PC PARTS-Z"
        title="RAMs - Rams"
        subtitle="Powering Your Next Upgrade"
        image={RamLogo}
        scrollToId="product-items"
      />
      <ProductList apiURL="/api/ram.json" />
    </>
  );
}

export default Ram;
