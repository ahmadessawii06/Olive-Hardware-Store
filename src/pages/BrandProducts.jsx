import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import brands from "../components/BrandsSection/brands.json";
import ProductList from "../components/ProductList/ProductList";

export default function BrandProducts() {
  const { slug } = useParams();
  const brand = brands.find((entry) => entry.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  return (
    <main>
      <div className="mx-auto max-w-[1400px] px-6 pt-6">
        <Link className="text-[#385c24] underline" to="/brands">
          Back to brands
        </Link>
      </div>
      {brand ? (
        <ProductList key={slug} brand={brand} />
      ) : (
        <h1 className="px-6 py-12 text-center text-2xl font-bold">
          Brand not found
        </h1>
      )}
    </main>
  );
}
