import "./Navbar.css";
import logo from "../../assets/logo.png";
import { ShoppingCart } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();
  const currentPath = location.pathname;

  const getActiveMenu = () => {
    if (currentPath === "/") return "home";
    if (currentPath.includes("/cpu")) return "cpu";
    if (currentPath.includes("/gpu")) return "gpu";
    if (currentPath.includes("/case")) return "case";
    if (currentPath.includes("/ram")) return "ram";
    return "home";
  };

  const [menu, setMenu] = useState(getActiveMenu());

  return (
    <div className="navbar">
      <Link to="/" className="nav-logo" style={{ textDecoration: "none" }}>
        <img src={logo} alt="logo" />
      </Link>

      <ul className="nav-menu">
        <li onClick={() => setMenu("home")}>
          <Link to="/" style={{ textDecoration: "none", color: "inherit" }}>
            Home
          </Link>
          {menu === "home" && <hr />}
        </li>

        <li onClick={() => setMenu("cpu")}>
          <Link to="/cpu" style={{ textDecoration: "none", color: "inherit" }}>
            Processors
          </Link>
          {menu === "cpu" && <hr />}
        </li>

        <li onClick={() => setMenu("gpu")}>
          <Link to="/gpu" style={{ textDecoration: "none", color: "inherit" }}>
            Graphics Cards
          </Link>
          {menu === "gpu" && <hr />}
        </li>

        <li onClick={() => setMenu("case")}>
          <Link to="/case" style={{ textDecoration: "none", color: "inherit" }}>
            Cases
          </Link>
          {menu === "case" && <hr />}
        </li>

        <li onClick={() => setMenu("ram")}>
          <Link to="/ram" style={{ textDecoration: "none", color: "inherit" }}>
            RAM
          </Link>
          {menu === "ram" && <hr />}
        </li>
      </ul>

      <div className="nav-login-cart">
        <Link to="/login" style={{ textDecoration: "none" }}>
          <button>Login</button>
        </Link>

        <Link
          to="/cart"
          style={{ textDecoration: "none", position: "relative" }}
        >
          <ShoppingCart size={24} />
          <div className="nav-cart-count">0</div>
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
