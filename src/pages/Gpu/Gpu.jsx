import { useEffect, useState } from "react";
import { ProductCard } from "../../components/ProductCard/ProductCard";
import HeroSection from "../../components/HeroSection/HeroSection";
import Pagination from "../../components/Pagination/Pagination";
import GpuLogo from "../../../public/images/gpu/logo.png";
import "./gpu.css";

function Gpu() {
  const [gpuProducts, setGpuProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const itemsPerPage = 25;

  useEffect(() => {
    const fetchGpus = async () => {
      setLoading(true);
      try {
        const res = await fetch(
          "https://69456598ed253f51719b3e29.mockapi.io/api/gpus"
        );
        if (!res.ok) throw new Error("Failed to fetch data");
        const data = await res.json();
        setGpuProducts(data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setError(err.message);
        setLoading(false);
      }
    };

    fetchGpus();
  }, []);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = gpuProducts.slice(startIndex, endIndex);

  return (
    <>
      <HeroSection
        brand="PC PARTS-Z"
        title="GPUs - Graphics Cards"
        subtitle="Powering Your Next Upgrade"
        image={GpuLogo}
        scrollToId="gpu-items"
      />

      <div className="gpu-page">
        <div className="gpu-header" id="gpu-items">
          <h2>Available Graphics Cards</h2>
          <p className="gpu-count">
            {loading ? (
              "Loading..."
            ) : (
              <>
                Showing {startIndex + 1}-
                {Math.min(endIndex, gpuProducts.length)} of {gpuProducts.length}{" "}
                products
              </>
            )}
          </p>
        </div>

        {loading ? (
          <div className="gpu-loading">
            <div className="spinner"></div>
            <p>Loading graphics cards...</p>
          </div>
        ) : error ? (
          <div className="gpu-error">
            <p>❌ Error: {error}</p>
            <button onClick={() => window.location.reload()}>Retry</button>
          </div>
        ) : (
          <>
            <div className="gpu-container">
              {currentItems.map((item) => (
                <ProductCard key={item.id} item={item} />
              ))}
            </div>

            {gpuProducts.length > itemsPerPage && (
              <div className="pagination-wrapper">
                <Pagination
                  totalItems={gpuProducts.length}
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

export default Gpu;
