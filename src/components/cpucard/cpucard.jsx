import "./CpuCard.css";

function CpuCard({ img, name, price }) {
  return (
    <div className="cpu-card">
      <img src={img} alt={name} className="cpu-img" />

      <div className="cpu-info">
        <span className="cpu-price"> ₪{price}</span>
        <span className="cpu-name">{name}</span>
      </div>
    </div>
  );
}

export default CpuCard;
