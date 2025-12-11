import {GpuCard} from "../../components/gpucard/GpuCard";
import gpuProducts from "./gpuData";
function Gpu() {
  return (
    <div style={{
      display: "flex",
      gap: "20px",
      flexWrap: "wrap",
      padding: "20px",
      justifyContent: "center"
    }}>
      {gpuProducts.map((item, index) => (
        <GpuCard 
          key={index}
          image={item.image}
          name={item.name}
          price={item.price}
        />
      ))}
    </div>
  );
}

export default Gpu;