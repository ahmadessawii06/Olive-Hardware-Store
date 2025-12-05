import "./Navbar.css";
import logo from "../../assets/logo.png";
import { ShoppingCart } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [menu, setMenu] = useState("home");

  return (
    <div className="navbar">
      <div className="nav-logo">
        <img src={logo} alt="logo" />
      </div>
      <ul className="nav-menu">
        <li
          onClick={() => {
            setMenu("home");
          }}
        >
          <Link to="/" style={{ textDecoration: "none" }}>
            Home
          </Link>
          {menu === "home" ? <hr /> : <></>}
        </li>
        <li
          onClick={() => {
            setMenu("cpu");
          }}
        >
          <Link to="/cpu" style={{ textDecoration: "none" }}>
            Processors
          </Link>
          {menu === "cpu" ? <hr /> : <></>}
        </li>
        <li
          onClick={() => {
            setMenu("gpu");
          }}
        >
          <Link to="/gpu" style={{ textDecoration: "none" }}>
            Grahpics cards
          </Link>
          {menu === "gpu" ? <hr /> : <></>}
        </li>
        <li
          onClick={() => {
            setMenu("case");
          }}
        >
          <Link to="/case" style={{ textDecoration: "none" }}>
            Cases
          </Link>
          {menu === "case" ? <hr /> : <></>}
        </li>
        <li
          onClick={() => {
            setMenu("ram");
          }}
        >
          <Link to="/ram" style={{ textDecoration: "none" }}>
            Ram
          </Link>
          {menu === "ram" ? <hr /> : <></>}
        </li>
      </ul>
      <div className="nav-login-cart">
        <Link to="/login" style={{ textDecoration: "none" }}>
          <button>Login</button>
        </Link>
        <Link to="/cart" style={{ textDecoration: "none" }}>
          <ShoppingCart size={24} />
        </Link>
        <div className="nav-cart-count">0</div>
      </div>
    </div>
  );
};

export default Navbar;
