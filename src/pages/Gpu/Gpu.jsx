import { ProductCard } from "../../components/ProductCard/ProductCard";
import gpuProducts from "./gpuData";
function Gpu() {
  return (
    <div
      style={{
        display: "flex",
        gap: "20px",
        flexWrap: "wrap",
        padding: "20px",
        justifyContent: "center",
      }}
    >
      {gpuProducts.map((i, index) => (
        <ProductCard key={index} item={i} />
      ))}
    </div>
  );
}

export default Gpu;
