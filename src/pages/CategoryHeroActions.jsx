export default function CategoryHeroActions({ productLabel, targetId = "product-items", primaryLabel = "Latest Collection" }) {
  const href = `#${targetId}`;

  function accountForStickyNavbar() {
    const target = document.getElementById(targetId);
    const navbar = document.querySelector(".navbar");
    if (target && navbar) {
      target.style.scrollMarginTop = `${navbar.offsetHeight + 12}px`;
    }
  }

  return (
    <div className="category-hero__actions">
      <a className="category-hero__cta" href={href} onClick={accountForStickyNavbar}>
        {primaryLabel} <span aria-hidden="true">→</span>
      </a>
      {productLabel && (
        <a className="category-hero__view-all" href={href} onClick={accountForStickyNavbar}>
          View all {productLabel}
        </a>
      )}
    </div>
  );
}
