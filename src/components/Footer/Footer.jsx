import { NavLink } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { navigationLabels } from "../../navigationLabels";
import "./Footer.css";
import logo from "./assets/olive-logo.svg";
import facebookIcon from "./assets/social/facebook.png";
import discordIcon from "./assets/social/discord.png";
import xIcon from "./assets/social/x.png";
import instagramIcon from "./assets/social/instagram.png";
import youtubeIcon from "./assets/social/youtube.png";
import githubIcon from "./assets/social/github.png";

const pages = [
  {
    "label": "Home",
    "to": "/"
  },
  {
    "label": navigationLabels.cpu,
    "to": "/cpu"
  },
  {
    "label": navigationLabels.gpu,
    "to": "/gpu"
  },
  {
    "label": navigationLabels.case,
    "to": "/case"
  },
  {
    "label": navigationLabels.ram,
    "to": "/ram"
  },
  {
    "label": navigationLabels.motherboard,
    "to": "/motherboards"
  },
  {
    "label": navigationLabels.brands,
    "to": "/brands"
  }
];
const company = [
  {
    "label": "About Us",
    "to": "/about-us"
  }
];
const account = [
  { label: "Login", to: "/Login" },
  { label: "Your Cart", to: "/cart" },
];
const socials = [
  { label: "Facebook", icon: facebookIcon, href: "https://www.facebook.com/" },
  { label: "Discord", icon: discordIcon, href: "https://discord.com/" },
  { label: "X", icon: xIcon, href: "https://x.com/" },
  { label: "Instagram", icon: instagramIcon, href: "https://www.instagram.com/" },
  { label: "YouTube", icon: youtubeIcon, href: "https://www.youtube.com/" },
  { label: "GitHub", icon: githubIcon, href: "https://github.com/" },
];

function scrollToTop(event) {
  if (event.defaultPrevented || event.button !== 0 ||
      event.metaKey || event.altKey || event.ctrlKey || event.shiftKey) return;
  window.scrollTo({ top: 0, behavior: "instant" });
}

function LinkColumn({ title, items, className }) {
  return (
    <nav className={`of-column ${className}`} aria-label={`Footer ${title}`}>
      <h2>{title}</h2>
      <ul>
        {items.map(({ label, to }) => (
          <li key={label}>
            <NavLink to={to} end={to === "/"} className="of-link" onClick={scrollToTop}>
              <span>{label}</span>
              <ChevronRight aria-hidden="true" />
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Footer() {
  return (
    <footer className="olive-footer" aria-label="OLIVE footer">
      <div className="of-stage">
        <div className="of-brand">
          <NavLink to="/" className="of-brand-lockup" aria-label="OLIVE home" onClick={scrollToTop}>
            <img className="of-logo" src={logo} alt="" />
            <span className="of-wordmark" aria-hidden="true">
              <strong>OLIVE</strong>
              <small>
                {Array.from("HARDWARE STORE", (character, index) => (
                  <span key={index}>{character === " " ? " " : character}</span>
                ))}
              </small>
            </span>
          </NavLink>
          <p>Gaming hardware and PC components.</p>
        </div>
        <LinkColumn title="Pages" items={pages} className="of-pages" />
        <LinkColumn title="Company" items={company} className="of-company" />
        <nav className="of-column of-account" aria-label="Footer account">
          <h2>Account</h2>
          <ul>
            {account.map((item) => (
              <li key={item.label}>
                <NavLink to={item.to} className="of-account-link" onClick={scrollToTop}>
                  <span>{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <section className="of-follow" aria-label="Follow OLIVE">
          <h2>Follow Us</h2>
          <div className="of-socials">
            {socials.map(({ label, href, icon }) => <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label} (opens in new tab)`} title={label}><img src={icon} alt="" /></a>)}
          </div>
        </section>
        <p className="of-copyright">© 2025 OLIVE. Made by Olive hardware developers team</p>
      </div>
    </footer>
  );
}
