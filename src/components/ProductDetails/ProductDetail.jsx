import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ShoppingCart, Share2, Check, ArrowLeft, Star } from "lucide-react";
import "./ProductDetail.css";

function ProductDetail() {
  const { id, category } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [addedToCart, setAddedToCart] = useState(false);

  useEffect(() => {
    // console.log(`ddddddddddddddddd ${id} www ${category}`);
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const apiUrls = {
          cpu: "https://69456598ed253f51719b3e29.mockapi.io/api/cpus",
          gpu: "https://69456598ed253f51719b3e29.mockapi.io/api/gpus",
          case: "https://mock.zunoy.com/G6pYeKFn/cases",
          ram: "https://mock.zunoy.com/G6pYeKFn/ram",
        };

        const res = await fetch(apiUrls[category]);
        const data = await res.json();
        console.log(data);

        const foundProduct = data.find((item) => item.id == id);
        console.log(foundProduct);
        setProduct(foundProduct);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id, category]);

  const handleAddToCart = () => {
    setAddedToCart(true);
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    setTimeout(() => setAddedToCart(false), 2000);
  };

  if (loading) {
    return (
      <div className="product-loading">
        <div className="spinner"></div>
        <p>Loading product details...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="product-error">
        <p>❌ Product not found</p>
        <button onClick={() => navigate(-1)}>Go Back</button>
      </div>
    );
  }

  const productImages = [product.image, product.image, product.image];

  return (
    <div className="product-detail-page">
      <button className="back-btn" onClick={() => navigate(-1)}>
        <ArrowLeft size={20} />
        Back to Products
      </button>

      <div className="product-detail-container">
        <div className="product-gallery">
          <div className="main-image">
            <img src={productImages[selectedImage]} alt={product.name} />
          </div>

          <div className="image-thumbnails">
            {productImages.map((img, index) => (
              <div
                key={index}
                className={`thumbnail ${
                  selectedImage === index ? "active" : ""
                }`}
                onClick={() => setSelectedImage(index)}
              >
                <img src={img} alt={`${product.name} ${index + 1}`} />
              </div>
            ))}
          </div>
        </div>

        <div className="product-info">
          <div className="product-header">
            <div>
              <span className="product-category">{category.toUpperCase()}</span>
              <h1 className="product-title">{product.name}</h1>
            </div>
          </div>

          <div className="product-rating">
            <div className="stars">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={18} fill="#f59e0b" color="#f59e0b" />
              ))}
            </div>
            <span className="rating-text">4.8 (124 reviews)</span>
          </div>

          <div className="product-price">
            <span className="current-price">${product.price}</span>
          </div>

          <div className="product-description">
            <h3>Description</h3>
            <p>
              {product.description ||
                `High-performance ${category} designed for gaming and professional workloads. 
              Features cutting-edge technology and exceptional build quality.`}
            </p>
          </div>

          <div className="product-specs">
            <h3>Specifications</h3>
            <div className="specs-grid">
              <div className="spec-item">
                <span className="spec-label">Brand:</span>
                <span className="spec-value">{product.brand || "N/A"}</span>
              </div>
              <div className="spec-item">
                <span className="spec-label">Model:</span>
                <span className="spec-value">
                  {product.model || product.name}
                </span>
              </div>
              <div className="spec-item">
                <span className="spec-label">Cores:</span>
                <span className="spec-value">{product.cores || "N/A"}</span>
              </div>
              <div className="spec-item">
                <span className="spec-label">Clock Speed:</span>
                <span className="spec-value">{product.speed || "N/A"}</span>
              </div>
            </div>
          </div>

          <div className="action-buttons">
            <button
              className={`add-to-cart-btn ${addedToCart ? "added" : ""}`}
              onClick={handleAddToCart}
            >
              {addedToCart ? (
                <>
                  <Check size={20} />
                  Added to Cart!
                </>
              ) : (
                <>
                  <ShoppingCart size={20} />
                  Add to Cart
                </>
              )}
            </button>
            <button className="buy-now-btn">Buy Now</button>
          </div>

          <div className="product-features">
            <div className="feature">
              <Check size={18} />
              <span>Free Shipping</span>
            </div>
            <div className="feature">
              <Check size={18} />
              <span>30-Day Returns</span>
            </div>
            <div className="feature">
              <Check size={18} />
              <span>1-Year Warranty</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
