import { useState } from "react";
import cpuProducts from "./cpudata.jsx";
import ProductCard from "../../components/ProductCard/ProductCard";
import Pagination from "../../components/pagination/pagination.jsx";

import "./cpu.css";

function Cpu() {

  const [currentPage, setCurrentPage] = useState(1);

  
  const itemsPerPage = 25;

 
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = cpuProducts.slice(startIndex, endIndex);

  return (
    <>
      
      <div className="cpu-container">
        {currentItems.map((item) => (
          <ProductCard key={item.id} item={item} />
        ))}
      </div>

      <div className="pagination-wrapper">
      <Pagination
        totalItems={cpuProducts.length}
        itemsPerPage={itemsPerPage}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
      />
       </div>
    </>
  );
}

export default Cpu;
