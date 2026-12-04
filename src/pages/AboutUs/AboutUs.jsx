import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Github } from "lucide-react";
import CategoryHeroBackground from "../CategoryHeroBackground";
import "../category-hero.css";
import "./about-us.css";

const assets = import.meta.env.BASE_URL + "olive-about/assets/";
const teamPhotos = import.meta.env.BASE_URL + "olive-about/team/";
const team = [
  { name: "Zaid", handle: "zmayyalleh-alt", photo: "zaid" },
  { name: "Mahmoud", handle: "mahadham96-blip", photo: "mahmoud" },
  { name: "Waleed", handle: "waleed-dev-0", photo: "waleed" },
  { name: "Saif", handle: "saifabuzaroor", photo: "saif" },
  { name: "Ahmad", handle: "ahmadessawii06", photo: "ahmad" },
];

export default function AboutUs() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <main className="olive-about" lang="en" dir="ltr">
      <section className="oa-hero" aria-labelledby="oa-title">
        <CategoryHeroBackground />
        <div className="oa-container oa-hero-inner">
          <div>
            <p className="oa-eyebrow">About OLIVE</p>
            <h1 id="oa-title">The right parts for <span>your next build.</span></h1>
            <p className="oa-intro">
              OLIVE is a PC hardware store for gamers and creators. Shop trusted
              brands and get help choosing components that work together.
            </p>
            <Link to="/#popular-section" className="oa-cta">
              Explore PC Parts <img src={assets + "arrow.svg"} alt="" />
            </Link>
          </div>
          <div className="oa-art">
            <img
              src={assets + "hero-pc.png"}
              alt="White gaming PC with gold lighting"
              className="oa-hero-photo"
              width="397"
              height="345"
              fetchPriority="high"
            />
          </div>
        </div>
      </section>

      <section className="oa-container oa-benefits" aria-labelledby="oa-benefits-title">
        <h2 id="oa-benefits-title">Why shop OLIVE?</h2>
        <div className="oa-grid">
          <div>
            <h3>Genuine hardware</h3>
            <p>Authentic components from trusted manufacturers.</p>
          </div>
          <div>
            <h3>Parts for your budget</h3>
            <p>Options for your first build or your next upgrade.</p>
          </div>
          <div>
            <h3>Practical advice</h3>
            <p>Help choosing compatible parts for the way you use your PC.</p>
          </div>
        </div>
      </section>
      <section className="oa-team" aria-labelledby="oa-team-title">
        <div className="oa-container">
          <h2 id="oa-team-title">Meet the developers</h2>
          <ul className="oa-team-grid">
            {team.map(({ name, handle, photo }) => (
              <li key={handle}>
                <a className="oa-team-profile" href={`https://github.com/${handle}`}
                  target="_blank" rel="noopener noreferrer"
                  aria-label={`${name} on GitHub`}>
                  <img src={`${teamPhotos}${photo}.jpg`} alt="" width="96" height="96" loading="lazy" />
                  <strong>{name}</strong>
                  <span className="oa-team-handle">
                    <Github size={15} aria-hidden="true" />
                    @{handle}
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
