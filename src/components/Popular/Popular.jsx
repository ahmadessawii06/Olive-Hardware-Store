import React, { useEffect, useState } from "react";
// import "./Popular.css";
import ProductCard from "../ProductCard/ProductCard";

function Popular() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch(
          "https://olive-hardware-storee.free.beeceptor.com/popular",
        );
        if (!res.ok) throw new Error("Failed to fetch data");
        const data = await res.json();
        setProducts(data);
      } catch (err) {
        console.error(err);
        setProducts([]);
      }
    };

    fetchProducts();
  }, []);

  return (
    <section
      className="flex flex-col items-center gap-5 bg-[#f9fafb] px-5 py-12"
      id="popular-section"
    >
      <h1 className="m-0 text-[40px] font-bold text-[#171717] max-sm:text-[28px]">
        POPULAR IN USA
      </h1>
      <hr className="mt-3 h-1 w-40 rounded-[10px] border-none bg-[#252525]" />

      <div className="mt-6 grid w-full max-w-[1300px] grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-11 px-3 max-lg:grid-cols-[repeat(auto-fill,minmax(240px,1fr))] max-lg:gap-6 max-sm:grid-cols-1 max-sm:gap-5">
        {products.map((item) => (
          <ProductCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}

export default Popular;
