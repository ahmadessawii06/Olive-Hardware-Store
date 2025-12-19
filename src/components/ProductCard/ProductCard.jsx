import "./ProductCard.css";
export function ProductCard({ item }) {
  return (
    <div className="gpu-card">
      <img src={item.image} alt={item.name} className="gpu-img" />

      <div className="container">
        <h3 className="gpu-name">{item.name}</h3>
        <p className="gpu-price">₪{item.price}</p>
        <button className="btn">ADD TO CART</button>
      </div>
    </div>
  );
}
export default ProductCard;