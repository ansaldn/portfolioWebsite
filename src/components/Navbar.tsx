import { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

const links = [
  { to: "/clients", label: "Clients" },
  { to: "/services", label: "Services" },
  { to: "/business", label: "Working together" },
  { to: "/contact", label: "Contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  // Close the mobile menu on navigation and on Escape.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="site-header">
      <div className="wrap site-header__inner">
        <Link to="/" className="site-header__brand">
          <span className="site-header__name">David Ansa</span>
          <span className="site-header__role">Identity &amp; access management</span>
        </Link>

        <button
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Menu"}
        </button>

        <nav
          id="site-nav"
          className={`site-nav ${open ? "is-open" : ""}`}
          aria-label="Main"
        >
          <ul className="site-nav__links">
            {links.map((l) => (
              <li key={l.to}>
                <NavLink to={l.to}>{l.label}</NavLink>
              </li>
            ))}
          </ul>
          <div className="site-nav__actions">
            <ThemeToggle />
            <Link to="/engage" className="btn">
              Book a call
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
