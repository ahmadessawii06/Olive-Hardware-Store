import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { navigationLabels } from "../../navigationLabels";
import CategoryHeroBackground from "../CategoryHeroBackground";
import { paths } from "./icons";
import "./home.css";

const asset = (file) => `${import.meta.env.BASE_URL}olive-home/assets/${file}`;
const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const categories = [
  { name: navigationLabels.cpu, to: "/cpu", icon: "cpu", image: "category-cpu.webp" },
  { name: navigationLabels.gpu, to: "/gpu", icon: "gpu", image: "category-gpu.webp" },
  { name: navigationLabels.ram, to: "/ram", icon: "memory", image: "category-memory.webp" },
  { name: navigationLabels.case, to: "/case", icon: "case", image: "category-cases.webp" },
  { name: navigationLabels.motherboard, to: "/motherboards", icon: "board", image: "category-motherboard.webp" },
];
const brands = [
  { id: "nvidia", name: "NVIDIA" },
  { id: "amd", name: "AMD" },
  { id: "intel", name: "Intel" },
  { id: "asus", name: "ASUS" },
  { id: "corsair", name: "Corsair" },
];
const benefits = [
  { icon: "truck", title: "Free Shipping", text: "On qualifying orders" },
  { icon: "cpu", title: "PC Components", text: "Shop five categories" },
  { icon: "shield", title: "Top Hardware Brands", text: "Find your favorites" },
  { icon: "cart", title: "Saved Cart", text: "Keep your selections" },
];

function Icon({ name }) {
  return (
    <svg className="oh-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"
      dangerouslySetInnerHTML={{ __html: paths[name] }}
    />
  );
}

function offsetSectionAnchor(event) {
  const hash = event.currentTarget.hash;
  const section = document.getElementById(hash.slice(1));
  const navbar = document.querySelector(".navbar");
  if (!section || !navbar) return;

  const height = navbar.offsetHeight;
  section.style.scrollMarginTop = `${height + 12}px`;

  // The menu can wrap onto a different number of rows when its font loads.
  document.fonts?.ready.then(() => {
    if (!section.isConnected || window.location.hash !== hash || navbar.offsetHeight === height) return;
    section.style.scrollMarginTop = `${navbar.offsetHeight + 12}px`;
    section.scrollIntoView({ behavior: "instant" });
  });
}

function SectionTitle({ id, title, description, children }) {
  return (
    <div className="oh-wrap oh-heading">
      <div className="oh-heading-copy">
        <h2 id={id}>{title}</h2>
        <p>{description}</p>
      </div>
      {children}
    </div>
  );
}

function FeaturedProducts({ products, loading, error, onAddToCart }) {
  const track = useRef(null);
  const [notice, setNotice] = useState("");

  function move(direction) {
    const list = track.current;
    if (!list?.firstElementChild) return;
    const end = list.scrollWidth - list.clientWidth;
    if (end <= 1) return;
    const step = list.firstElementChild.getBoundingClientRect().width + parseFloat(getComputedStyle(list).columnGap);
    const next = direction === 1 && list.scrollLeft >= end - 3 ? 0
      : direction === -1 && list.scrollLeft <= 3 ? end
      : list.scrollLeft + direction * step;
    list.scrollTo({ left: next, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }

  function add(product) {
    try {
      onAddToCart(product);
      setNotice(`${product.name} added to your cart.`);
    } catch {
      setNotice("Could not add this item to your cart.");
    }
  }

  return (
    <section className="oh-section oh-popular" id="popular-section" aria-labelledby="oh-popular-heading">
      <SectionTitle id="oh-popular-heading" title="Featured Products" description="Explore our featured PC components">
        {products.length > 1 && (
          <div className="oh-carousel-controls">
            <button type="button" onClick={() => move(-1)} aria-label="Previous products" aria-controls="oh-product-track"><Icon name="left" /></button>
            <button type="button" onClick={() => move(1)} aria-label="Next products" aria-controls="oh-product-track"><Icon name="right" /></button>
          </div>
        )}
      </SectionTitle>
      <div className="oh-wrap">
        {products.length > 0 && (
          <div ref={track} id="oh-product-track" className="oh-product-track" aria-label="Featured products carousel" tabIndex={0}>
            {products.map((product) => (
              <article className="oh-product" key={product.id}>
                <Link to={`/product/popular/${product.id}`} className="oh-product-link">
                  <div className="oh-product-image"><img src={product.image} alt="" loading="lazy" /></div>
                  <h3>{product.name}</h3>
                </Link>
                <div className="oh-product-bottom">
                  <span className="oh-price">{currency.format(product.price)}</span>
                  <button type="button" className="oh-cart-add" aria-label={`Add ${product.name} to cart`} disabled={product.inStock === false} onClick={() => add(product)}>
                    <Icon name="cart" />
                  </button>
                </div>
                {product.inStock === false && <p className="oh-stock">Out of stock</p>}
              </article>
            ))}
          </div>
        )}
        {!products.length && <p className="oh-product-message" role="status">{loading ? "Loading featured products…" : error ? "Featured products are currently unavailable." : "No featured products available right now."}</p>}
        <p className="oh-cart-notice" role="status">{notice}</p>
      </div>
    </section>
  );
}

export default function HomePage({ products, loading, error, onAddToCart }) {
  return (
    <main className="oh-home" lang="en" dir="ltr">
      <section className="oh-hero" aria-labelledby="oh-title">
        <div className="oh-hero-stage">
          <CategoryHeroBackground />
          <img className="oh-hero-art" src={asset("hero-hardware.webp")} alt="Gold-lit gaming PC, graphics card, processor and RGB memory" fetchPriority="high" width={634} height={411} />
          <div className="oh-wrap">
            <div className="oh-hero-copy">
              <p className="oh-eyebrow">PC PARTS &amp; GEAR</p>
              <h1 id="oh-title">Build Your<br />Ultimate <span>Gaming PC</span></h1>
              <p className="oh-hero-description">High-performance PC components for gamers, creators, and professionals.</p>
              <div className="oh-actions">
                <a href="#popular-section" className="oh-btn oh-btn-primary" onClick={offsetSectionAnchor}>Shop Now <Icon name="arrow" /></a>
                <a href="#oh-categories" className="oh-btn oh-btn-outline" onClick={offsetSectionAnchor}><Icon name="play" /> Browse Parts</a>
              </div>
            </div>
          </div>
        </div>
        <ul className="oh-wrap oh-benefits" aria-label="Store benefits">
          {benefits.map(({ icon, title, text }) => (
            <li className="oh-benefit" key={title}>
              <Icon name={icon} />
              <div><strong>{title}</strong><p>{text}</p></div>
            </li>
          ))}
        </ul>
      </section>

      <section className="oh-section oh-categories" id="oh-categories" aria-labelledby="oh-category-heading">
        <SectionTitle id="oh-category-heading" title="Shop by Category" description="Explore our wide range of PC components">
          <a href="#oh-category-list" className="oh-textlink" onClick={offsetSectionAnchor}>View All Categories <Icon name="arrow" /></a>
        </SectionTitle>
        <div className="oh-wrap oh-category-grid" id="oh-category-list">
          {categories.map(({ name, to, icon, image }) => (
            <Link key={to} to={to} className="oh-category">
              <img src={asset(image)} alt="" loading="lazy" />
              <span className="oh-category-label"><Icon name={icon} />{name}</span>
            </Link>
          ))}
        </div>
      </section>

      <FeaturedProducts products={products} loading={loading} error={error} onAddToCart={onAddToCart} />

      <div className="oh-bottom">
        <div className="oh-wrap">
          <section className="oh-brand-strip" aria-labelledby="oh-brand-heading">
            <div className="oh-brand-copy">
              <h2 id="oh-brand-heading">Top Brands</h2>
              <p>Trusted names in PC hardware</p>
            </div>
            <div className="oh-brand-logos">
              {brands.map(({ id, name }) => (
                <Link key={id} to={`/brands/${id}`} aria-label={name}>
                  <img src={asset(`brand-${id}.png`)} alt="" loading="lazy" />
                </Link>
              ))}
            </div>
            <Link to="/brands" className="oh-btn oh-btn-outline">View All Brands <Icon name="arrow" /></Link>
          </section>
          <div className="oh-promos">
            <article className="oh-promo">
              <img src={asset("promo-gpu.webp")} alt="" loading="lazy" />
              <div className="oh-promo-copy">
                <p className="oh-promo-kicker">LATEST GPUs</p>
                <h2>Next-Gen <span>Graphics</span></h2>
                <p>Unleash ultimate performance for gaming and creation.</p>
                <Link to="/gpu" className="oh-btn oh-btn-primary">Shop Graphics Cards <Icon name="arrow" /></Link>
              </div>
            </article>
            <article className="oh-promo">
              <img src={asset("promo-builder.webp")} alt="" loading="lazy" />
              <div className="oh-promo-copy">
                <p className="oh-promo-kicker">BUILD YOURS</p>
                <h2>Plan Your <span>Next Build</span></h2>
                <p>Find the components for your next PC.</p>
                <a href="#oh-categories" className="oh-btn oh-btn-primary" onClick={offsetSectionAnchor}><Icon name="tools" /> Explore Components <Icon name="arrow" /></a>
              </div>
            </article>
          </div>
        </div>
      </div>
    </main>
  );
}
