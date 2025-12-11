import "./GpuCard.css";
export function GpuCard({ image, name, price }) {
  return (
    <div className="gpu-card">
      <img src={image} alt={name} className="gpu-img" />

      <h3 className="gpu-name">{name}</h3>

      <p className="gpu-price">${price}</p>
    </div>
  );
}

