import "./App.css";
import Navbar from "./components/Navbar/Navbar";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Shop from "./pages/Shop";
import Product from "./pages/Product";
import Cart from "./pages/Cart";
import LoginSignup from "./pages/Auth/LoginSignup";

import Cpu from "./pages/Cpu/Cpu";
import Case from "./pages/Case/Case";
import Gpu from "./pages/Gpu/Gpu";
import HeroSection from "./components/HeroSection/HeroSection";
import ProductDetail from "./components/ProductDetails/ProductDetail";

function App() {
  return (
    <div>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Shop />} />

          <Route path="/cpu" element={<Cpu />} />
          <Route path="/gpu" element={<Gpu />} />
          <Route path="/case" element={<Case/>} />
          <Route path="/ram" element={<HeroSection />} />
          <Route path="/product" element={<Product />}>
            <Route path=":productId" element={<Product />} />
          </Route>
          <Route path="/product/:category/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/Login" element={<LoginSignup />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
