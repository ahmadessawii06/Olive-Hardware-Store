// src/components/home/CategorySection/CategorySection.jsx
import React from "react";
import ProductCard from "../ProductCard/ProductCard";
import "./CategorySection.css";

const CategorySection = ({ category, products }) => {
  return (
    <section className="category-section" id={category.id}>
      <div className="category-container">
        {/* Section Header */}
        <div className="category-header">
          <div className="category-title-wrapper">
            <h2 className="category-title">{category.name}</h2>
            <div className="category-line"></div>
          </div>
          <p className="category-subtitle">{category.nameAr}</p>
          <button className="btn-view-all">
            عرض الكل
            <svg
              className="arrow-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />
            </svg>
          </button>
        </div>

        {/* Products Grid */}
        <div className="products-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategorySection;
