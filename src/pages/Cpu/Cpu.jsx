import { useState, useEffect } from "react";
import "./cpu.css";
import { ProductCard } from "../../components/ProductCard/ProductCard";
import Pagination from "../../components/Pagination/Pagination.jsx";
import HeroSection from "../../components/HeroSection/HeroSection.jsx";
import CpuLogo from "../../../public/images/cpu/logo.png";

function Cpu() {
  const [cpuProducts, setCpuProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const itemsPerPage = 25;
  useEffect(() => {
    fetch("https://69456598ed253f51719b3e29.mockapi.io/api/cpus")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch data");
        return res.json();
      })
      .then((data) => {
        setCpuProducts(data);
      })
      .catch((err) => {
        console.error(err);
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = cpuProducts.slice(startIndex, endIndex);

  return (
    <>
      <HeroSection
        brand="PC PARTS-Z"
        title="CPUS - PROCESSORS"
        subtitle="Powering Your Next Upgrade"
        image={CpuLogo}
        scrollToId="cpu-items"
      />

      <div className="cpu-page">
        <div className="cpu-header" id="cpu-items">
          <h2>Available Processors</h2>
          <p className="cpu-count">
            {loading ? (
              "Loading..."
            ) : (
              <>
                Showing {startIndex + 1}-
                {Math.min(endIndex, cpuProducts.length)} of {cpuProducts.length}{" "}
                products
              </>
            )}
          </p>
        </div>

        {loading ? (
          <div className="cpu-loading">
            <div className="spinner"></div>
            <p>Loading processors...</p>
          </div>
        ) : error ? (
          <div className="cpu-error">
            <p>❌ Error: {error}</p>
            <button onClick={() => window.location.reload()}>Retry</button>
          </div>
        ) : (
          <>
            <div className="cpu-container">
              {currentItems.map((item) => (
                <ProductCard key={item.id} item={item} />
              ))}
            </div>

            {cpuProducts.length > itemsPerPage && (
              <div className="pagination-wrapper">
                <Pagination
                  totalItems={cpuProducts.length}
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

export default Cpu;
