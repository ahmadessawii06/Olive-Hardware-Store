import { useState } from "react";
import {
  Cpu,
  Keyboard,
  Sparkles,
  Monitor,
  Search,
  User,
  ShoppingCart,
} from "lucide-react";

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <div className="container">
        <a href="/" className="logo">
          <div className="logo-icon">
            <img alt="Logo" />
          </div>
          <div className="logo-text">
            <span className="brand-name">Olive Hardware</span>
            <span className="brand-subtitle">Premium Components</span>
          </div>
        </a>

        <nav className={open ? "nav-open" : ""}>
          <a href="/components" className="nav-link">
            <Cpu className="nav-icon" size={18} />
            Components
          </a>
          <a href="/peripherals" className="nav-link">
            <Keyboard className="nav-icon" size={18} />
            Peripherals
          </a>
          <a href="/deals" className="nav-link">
            <Sparkles className="nav-icon" size={18} />
            Deals
          </a>
          <a href="/builds" className="nav-link">
            <Monitor className="nav-icon" size={18} />
            PC Builds
          </a>
        </nav>

        <div className="actions">
          <button className="action-btn search-btn">
            <Search size={20} />
          </button>
          <button className="action-btn account-btn">
            <User size={20} />
          </button>
          <button className="action-btn cart-btn">
            <ShoppingCart size={20} />
            <span className="cart-badge">3</span>
          </button>

          <button className="menu-btn" onClick={() => setOpen(!open)}>
            {open ? "✖" : "☰"}
          </button>
        </div>
      </div>
    </header>
  );
}
