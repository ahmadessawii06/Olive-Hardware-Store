import React from "react";
// import "./Popular.css";
import data_product from "../../data/data";
import ProductCard from "../ProductCard/ProductCard";

function Popular() {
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
        {data_product.map((item) => (
          <ProductCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}

export default Popular;
