import HeroSection from "../../components/HeroSection/HeroSection";
import CaseLogo from "../../../public/images/case/logo.jpg";
import ProductList from "../../components/ProductList/ProductList";

function Case() {
  return (
    <>
      <HeroSection
        brand="PC PARTS-Z"
        title="CASEs - Cases"
        subtitle="Powering Your Next Upgrade"
        image={CaseLogo}
        scrollToId="product-items"
      />
      <ProductList apiURL="https://694b1e4026e87077206754de.mockapi.io/api/cases" />
    </>
  );
}
export default Case;
