import React, { useState } from "react";
import "./ProductCard.css";

const ProductCard = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);

  const handleAddToCart = (e) => {
    e.preventDefault();
    console.log("Added to cart:", product);
  };

  return (
    <div
      className="product-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Product Badge */}
      {product.badge && (
        <div className={`product-badge badge-${product.badge.type}`}>
          {product.badge.text}
        </div>
      )}

      {/* Product Image */}
      <div className="product-image-container">
        <img src={product.image} alt={product.name} className="product-image" />
        {isHovered && (
          <div className="product-overlay">
            <button className="btn-quick-view">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                />
              </svg>
              عرض سريع
            </button>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="product-info">
        {/* Category */}
        <p className="product-category">{product.category}</p>

        {/* Name */}
        <h3 className="product-name">{product.name}</h3>

        {/* Brand */}
        <p className="product-brand">{product.brand}</p>

        {/* Rating */}
        <div className="product-rating">
          <div className="stars">
            {[...Array(5)].map((_, index) => (
              <svg
                key={index}
                className={`star ${
                  index < Math.floor(product.rating) ? "star-filled" : ""
                }`}
                viewBox="0 0 24 24"
              >
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            ))}
          </div>
          <span className="rating-count">({product.reviewCount})</span>
        </div>

        {/* Price */}
        <div className="product-pricing">
          {product.oldPrice && (
            <span className="product-old-price">${product.oldPrice}</span>
          )}
          <span className="product-price">${product.price}</span>
        </div>

        {/* Stock Status */}
        <div
          className={`stock-status ${
            product.inStock ? "in-stock" : "out-of-stock"
          }`}
        >
          <div className="stock-indicator"></div>
          <span>{product.inStock ? "متوفر" : "غير متوفر"}</span>
        </div>

        {/* Actions */}
        <button
          className="btn-add-to-cart"
          onClick={handleAddToCart}
          disabled={!product.inStock}
        >
          <svg
            className="cart-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
            />
          </svg>
          {product.inStock ? "أضف للسلة" : "غير متوفر"}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
