import "./HeroSection.css";

export default function HeroSection() {
  return (
    <div className="container">
      <div className="content">
        <div className="left-side">
          <p className="brand">PC PARTS</p>
          <h1 className="title">CPU PROCESSORS</h1>
          <p className="subtitles">Powring your next upgtm</p>
          <button className="btn">Latest Collection</button>
          <a href="#" className="link">
            View all Cpus
          </a>
        </div>

        <div className="right-side">
          <div className="image-box">
            <img src="" alt="" className="cpu-image" />
          </div>
        </div>
      </div>
    </div>
  );
}
