import { useEffect, useState } from "react";
import { catalogUrls, fetchProducts } from "../catalog";
import { addItemToCart } from "../cartStorage";
import HomePage from "./home/HomePage";

function addFeaturedItem(product) {
  addItemToCart(product, "popular");
}

export default function Shop() {
  const [catalog, setCatalog] = useState({ products: [], loading: true, error: false });

  useEffect(() => {
    const controller = new AbortController();
    fetchProducts(catalogUrls.popular, controller.signal)
      .then((products) => {
        if (!controller.signal.aborted) setCatalog({ products, loading: false, error: false });
      })
      .catch(() => {
        if (!controller.signal.aborted) setCatalog({ products: [], loading: false, error: true });
      });

    return () => controller.abort();
  }, []);

  return <HomePage {...catalog} onAddToCart={addFeaturedItem} />;
}
