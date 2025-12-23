// import "./App.css";
import Navbar from "./components/Navbar/Navbar";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Shop from "./pages/Shop";
import Cart from "./pages/Cart";
import LoginSignup from "./pages/Auth/LoginSignup";

import Cpu from "./pages/Cpu/Cpu";
import Case from "./pages/Case/Case";
import Gpu from "./pages/Gpu/Gpu";
import ProductDetail from "./components/ProductDetails/ProductDetail";
import Footer from "./components/Footer/Footer";
import Ram from "./pages/Ram/Ram";

function App() {
  return (
    <div>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Shop />} />

          <Route path="/cpu" element={<Cpu />} />
          <Route path="/gpu" element={<Gpu />} />
          <Route path="/case" element={<Case />} />
          <Route path="/ram" element={<Ram />} />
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
