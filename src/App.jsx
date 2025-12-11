import "./App.css";
import Navbar from "./components/Navbar/Navbar";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Shop from "./pages/Shop";
import ShopCategory from "./pages/Auth/ShopCategory";
import Product from "./pages/Product";
import Cart from "./pages/Cart";
import LoginSignup from "./pages/Auth/LoginSignup";
<<<<<<< HEAD
import Cpu from "./pages/Cpu/Cpu";
=======
import Gpu from "./pages/Gpu/Gpu";

>>>>>>> f7d875ed63cb2d8cc0c3907a63edab6f344edb4c


function App() {
  return (
    <div>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Shop />} />
<<<<<<< HEAD
          <Route path="/cpu" element={<Cpu/>} />
          <Route path="/gpu" element={<ShopCategory category="gpu" />} />
=======
          <Route path="/cpu" element={<ShopCategory category="cpu" />} />
          {/* <Route path="/gpu" element={<ShopCategory category="gpu" />} /> */}
>>>>>>> f7d875ed63cb2d8cc0c3907a63edab6f344edb4c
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
