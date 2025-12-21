import React from "react";
import "./Popular.css";
import data_product from "../../data/data";
import ProductCard from "../ProductCard/ProductCarD";

function Popular() {
  return (
    <section className="popular" id="popular-section">
      <h1>POPULAR IN USA</h1>
      <hr />

      <div className="popular-item">
        {data_product.map((item) => (
          <ProductCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}

export default Popular;
