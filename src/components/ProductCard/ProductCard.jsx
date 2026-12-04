import "./ProductCard.css";
import { useLocation, useNavigate } from "react-router-dom";
import { Eye, ShoppingCart } from "lucide-react";
import { addItemToCart } from "../../cartStorage";

export function ProductCard({ item, category: productCategory }) {
  const navigate = useNavigate();
  const location = useLocation();

  const category = productCategory ?? (location.pathname.includes("/cpu")
    ? "cpu"
    : location.pathname.includes("/gpu")
    ? "gpu"
    : location.pathname.includes("/case")
    ? "case"
    : location.pathname.includes("/ram")
    ? "ram"
    : location.pathname.includes("/")
    ? "popular"
    : "cpu");

  const handleViewDetails = () => {
    navigate(`/product/${category}/${item.id}`);
  };
  const handleAddToCart = (e) => {
    e.stopPropagation();
    addItemToCart(item, category);
  };
  return (
    <div className="product-card" onClick={handleViewDetails}>
      <div className="product-image-container">
        <img src={item.image} alt={item.name} className="product-image" />
        <div className="product-overlay">
          <button className="view-details-btn" onClick={handleViewDetails}>
            <Eye size={20} />
            View Details
          </button>
        </div>
      </div>

      <div className="product-details">
        <h3 className="product-name">{item.name}</h3>

        <div className="product-footer">
          <span className="product-price">${item.price}</span>
          <button className="cart-btn" onClick={handleAddToCart}>
            <ShoppingCart size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
export default ProductCard;
