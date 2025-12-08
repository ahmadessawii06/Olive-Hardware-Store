import "./GpuCard.css";
export function GpuCard({ image, name }) {
  return (
    <div className="gpu-card">
      <img src={image} alt={name} className="gpu-image" />
      <h3 className="gpu-name">{name}</h3>
    </div>
  );
}

