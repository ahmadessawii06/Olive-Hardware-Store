import { useEffect, useState } from "react";
import { ProductCard } from "../../components/ProductCard/ProductCard";
import HeroSection from "../../components/HeroSection/HeroSection";
import Pagination from "../../components/Pagination/Pagination";
import CaseLogo from "../../../public/images/case/logo.png";
import "./case.css";

function Case() {
  const [caseProducts, setCaseProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const itemsPerPage = 25;

  useEffect(() => {
    const fetchCases = async () => {
      setLoading(true);
      try {
        const res = await fetch(
          ""
        );
        if (!res.ok) throw new Error("Failed to fetch data");
        const data = await res.json();
        setCaseProducts(data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setError(err.message);
        setLoading(false);
      }
    };

    fetchCases();
  }, []);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = caseProducts.slice(startIndex, endIndex);

  return (
    <>
      <HeroSection
        brand="PC PARTS-Z"
        title="Cases - PC Cases"
        subtitle="Powering Your Next Upgrade"
        image={CaseLogo}
        scrollToId="case-items"
      />

      <div className="case-page">
        <div className="case-header" id="case-items">
          <h2>Available PC Cases</h2>
          <p className="case-count">
            {loading ? (
              "Loading..."
            ) : (
              <>
                Showing {startIndex + 1}-
                {Math.min(endIndex, caseProducts.length)} of {caseProducts.length}{" "}
                products
              </>
            )}
          </p>
        </div>

        {loading ? (
          <div className="case-loading">
            <div className="spinner"></div>
            <p>Loading PC cases...</p>
          </div>
        ) : error ? (
          <div className="case-error">
            <p>❌ Error: {error}</p>
            <button onClick={() => window.location.reload()}>Retry</button>
          </div>
        ) : (
          <>
            <div className="case-container">
              {currentItems.map((item) => (
                <ProductCard key={item.id} item={item} />
              ))}
            </div>

            {caseProducts.length > itemsPerPage && (
              <div className="pagination-wrapper">
                <Pagination
                  totalItems={caseProducts.length}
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

export default Case;