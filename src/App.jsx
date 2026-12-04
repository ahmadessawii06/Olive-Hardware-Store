import Navbar from "./components/Navbar/Navbar";
import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Shop from "./pages/Shop";
import AboutUs from "./pages/AboutUs/AboutUs";
import BrandProducts from "./pages/BrandProducts";
import BrandsSection from "./components/BrandsSection/BrandsSection";
import Cart from "./pages/Cart";
import LoginSignup from "./pages/Auth/LoginSignup";

import Cpu from "./pages/Cpu/Cpu";
import Case from "./pages/Case/Case";
import Gpu from "./pages/Gpu/Gpu";
import ProductDetail from "./components/ProductDetails/ProductDetail";
import Footer from "./components/Footer/Footer";
import Ram from "./pages/Ram/Ram";
import Motherboard from "./pages/Motherboard/Motherboard";

function ScrollToFragment() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) return;

    const target = document.getElementById(hash.slice(1));
    if (!target) return;

    const headerHeight = document.querySelector(".navbar")?.offsetHeight ?? 0;
    const top = target.getBoundingClientRect().top + window.scrollY - headerHeight;
    window.scrollTo({ top, behavior: "instant" });
  }, [pathname, hash]);

  return null;
}

function App() {
  return (
    <div>
      <BrowserRouter>
        <Navbar />
        <ScrollToFragment />
        <Routes>
          <Route path="/" element={<Shop />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/brands" element={<main><BrandsSection /></main>} />
          <Route path="/brands/:slug" element={<BrandProducts />} />

          <Route path="/cpu" element={<Cpu />} />
          <Route path="/gpu" element={<Gpu />} />
          <Route path="/case" element={<Case />} />
          <Route path="/ram" element={<Ram />} />
          <Route path="/motherboards" element={<Motherboard />} />
          <Route path="/product/:category/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/Login" element={<LoginSignup />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;
