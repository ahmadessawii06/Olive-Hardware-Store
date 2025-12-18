import { useEffect, useState } from "react";
import { ProductCard } from "../../components/ProductCard/ProductCard";
import gpufront from "../../assets/gpufront.png";

function Gpu() {
  const [gpuProducts, setGpuProducts] = useState([]);

  useEffect(() => {
    const fetchGpus = async () => {
      try {
        const res = await fetch("/api/products.json");
        const data = await res.json();
        setGpuProducts(data.gpus);
      } catch (err) {
        console.log(err);
      }
    };

    fetchGpus();
  }, []);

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
            height: "500px",
            borderRadius: "30px",
            marginBottom: "40px",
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
        {gpuProducts.map((item) => (
          <ProductCard key={item.id} item={item} />
        ))}
      </div>
    </>
  );
}

export default Gpu;
