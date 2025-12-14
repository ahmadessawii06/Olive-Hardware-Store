import { ProductCard } from "../../components/ProductCard/ProductCard";
import gpuProducts from "./gpuData";
import gpufront from "../../assets/gpufront.png";
function Gpu() {
  return (
    <>
   
   <div
  style={{
    display: "flex",
    justifyContent: "center",
    paddingTop: "60px",
  }}
>
  <img
    src={gpufront}
    alt="GPU Banner"
    style={{
       width: "80%",
       height:"500px",
       borderRadius:"30px",
       marginBottom:"40px"


     }}
  />
</div>
        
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
    </>
  );
}

export default Gpu;
