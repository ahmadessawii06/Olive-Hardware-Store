import "./App.css";
import Navbar from "./components/Navbar/Navbar";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Shop from "./pages/Shop";
import ShopCategory from "./pages/Auth/ShopCategory";
import Product from "./pages/Product";
import Cart from "./pages/Cart";
import LoginSignup from "./pages/Auth/LoginSignup";
import Gpu from "./pages/Gpu/Gpu";



function App() {
  return (
    <div>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Shop />} />
          <Route path="/cpu" element={<ShopCategory category="cpu" />} />
          {/* <Route path="/gpu" element={<ShopCategory category="gpu" />} /> */}
          <Route path="/cases" element={<ShopCategory category="cases" />} />
          <Route path="/ram" element={<ShopCategory category="ram" />} />
          <Route path="/product" element={<Product />}>
            <Route path=":productId" element={<Product />} />
          </Route>

          <Route path="/cart" element={<Cart />} />
          <Route path="/Login" element={<LoginSignup />} />
          <Route path="/gpu" element={<Gpu/>}/>
        
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
