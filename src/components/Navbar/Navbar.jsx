import "./Navbar.css";
import logo from "../Footer/assets/olive-logo.svg";
import { ShoppingCart } from "lucide-react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { navigationLabels } from "../../navigationLabels";

const Navbar = () => {
  const location = useLocation();
  const currentPath = location.pathname;

  const getActiveMenu = () => {
    if (currentPath === "/") return "home";
    if (currentPath.includes("/cpu")) return "cpu";
    if (currentPath.includes("/gpu")) return "gpu";
    if (currentPath.includes("/case")) return "case";
    if (currentPath.includes("/ram")) return "ram";
    if (currentPath.startsWith("/motherboards") || currentPath.startsWith("/product/motherboard/")) return "motherboard";
    if (currentPath.startsWith("/brands")) return "brands";
    if (currentPath === "/about-us") return "about";
    return "home";
  };

  const menu = getActiveMenu();

  return (
    <div className="navbar">
      <Link to="/" className="nav-logo" aria-label="OLIVE Hardware Store home">
        <img src={logo} alt="" width={64} height={64} />
        <span className="nav-wordmark" aria-hidden="true">
          <strong>OLIVE</strong>
          <small>
            {Array.from("Hardware Store", (character, index) => (
              <span key={index}>{character === " " ? " " : character}</span>
            ))}
          </small>
        </span>
      </Link>

      <ul className="nav-menu">
        <li>
          <Link to="/" style={{ textDecoration: "none", color: "inherit" }}>
            Home
          </Link>
          {menu === "home" && <hr />}
        </li>

        <li>
          <Link to="/cpu" style={{ textDecoration: "none", color: "inherit" }}>
            {navigationLabels.cpu}
          </Link>
          {menu === "cpu" && <hr />}
        </li>

        <li>
          <Link to="/gpu" style={{ textDecoration: "none", color: "inherit" }}>
            {navigationLabels.gpu}
          </Link>
          {menu === "gpu" && <hr />}
        </li>

        <li>
          <Link to="/case" style={{ textDecoration: "none", color: "inherit" }}>
            {navigationLabels.case}
          </Link>
          {menu === "case" && <hr />}
        </li>

        <li>
          <Link to="/ram" style={{ textDecoration: "none", color: "inherit" }}>
            {navigationLabels.ram}
          </Link>
          {menu === "ram" && <hr />}
        </li>

        <li>
          <NavLink to="/motherboards">
            {navigationLabels.motherboard}
          </NavLink>
          {menu === "motherboard" && <hr />}
        </li>

        <li>
          <NavLink to="/brands" style={{ textDecoration: "none", color: "inherit" }}>
            {navigationLabels.brands}
          </NavLink>
          {menu === "brands" && <hr />}
        </li>

        <li>
          <NavLink to="/about-us">
            About Us
          </NavLink>
          {menu === "about" && <hr />}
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
          <ShoppingCart size={27} />
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
