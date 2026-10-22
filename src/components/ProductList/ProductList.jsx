import { useEffect, useState } from "react";
import { ProductCard } from "../../components/ProductCard/ProductCard";
import PaginationUI from "../../components/Pagination/Pagination";

function ProductList({ apiURL }) {
  const [products, setProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const itemsPerPage = 24;

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const res = await fetch(apiURL);
        if (!res.ok) throw new Error("Failed to fetch data");
        const data = await res.json();
        setProducts(data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setError(err.message);
        setLoading(false);
      }
    };

    fetchProducts();
  }, [apiURL]);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = products.slice(startIndex, endIndex);
  return (
    <>
      <div className="mx-auto max-w-[1400px] px-6 py-12 max-md:px-4 max-md:py-8 max-sm:px-3 max-sm:py-6">
        <div
          className="mb-12 scroll-mt-[100px] text-center max-md:mb-8"
          id="product-items"
        >
          <h2 className="mb-3 bg-gradient-to-br from-[#7c8b5f] to-[#5d6b47] bg-clip-text text-[36px] font-extrabold text-transparent text-[#111827] max-md:text-[28px] max-sm:text-2xl">
            Available Products
          </h2>
          <p className="text-base font-medium text-[#6b7280] max-md:text-sm">
            {loading ? (
              "Loading..."
            ) : (
              <>
                Showing {startIndex + 1}-{Math.min(endIndex, products.length)}{" "}
                of {products.length} products
              </>
            )}
          </p>
        </div>

        {loading ? (
          <div className="flex min-h-[400px] flex-col items-center justify-center gap-6">
            <div className="h-[60px] w-[60px] animate-spin rounded-full border-4 border-[#e5e7eb] border-t-[#7c8b5f]"></div>
            <p className="text-lg font-medium text-[#6b7280]">
              Loading Products...
            </p>
          </div>
        ) : error ? (
          <div className="flex min-h-[400px] flex-col items-center justify-center gap-4">
            <p className="text-lg font-semibold text-[#ef4444]">
              ❌ Error: {error}
            </p>
            <button
              onClick={() => window.location.reload()}
              className="cursor-pointer rounded-lg border-none bg-gradient-to-br from-[#7c8b5f] to-[#8a9a6d] px-8 py-3 text-base font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(124,139,95,0.3)]"
            >
              Retry
            </button>
          </div>
        ) : (
          <>
            <div className="mx-auto mb-8 grid max-w-[1400px] animate-[fadeInUp_0.5s_ease] grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-[38px] px-6 max-xl:grid-cols-[repeat(auto-fill,minmax(250px,1fr))] max-xl:gap-5 max-md:grid-cols-[repeat(auto-fill,minmax(220px,1fr))] max-md:gap-4 max-md:px-4 max-sm:grid-cols-[repeat(auto-fill,minmax(160px,1fr))] max-sm:gap-3 max-sm:px-3">
              {currentItems.map((item) => (
                <ProductCard key={item.id} item={item} />
              ))}
            </div>

            {products.length > itemsPerPage && (
              <div className="flex justify-center w-full my-10">
                <PaginationUI
                  totalItems={products.length}
                  itemsPerPage={itemsPerPage}
                  currentPage={currentPage}
                  onPageChange={setCurrentPage}
                />
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
}

export default ProductList;
