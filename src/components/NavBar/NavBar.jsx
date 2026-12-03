import { useState } from "react";
import { Link } from "react-router";
import "./index.css";

const navigationLinks = [
  { label: "Services", to: "/#services" },
  { label: "Use Cases", to: "/#usecase" },
  { label: "Request a quote", to: "/#contactus", isCta: true },
];

function NavBar() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const renderLinks = (isSidebar = false) =>
    navigationLinks.map(({ label, to, isCta }) => (
      <li className={isCta && !isSidebar ? "button" : undefined} key={label}>
        <Link
          className={isCta && isSidebar ? "sidebar-cta" : undefined}
          to={to}
          onClick={() => setSidebarOpen(false)}
        >
          {label}
        </Link>
      </li>
    ));

  return (
    <nav aria-label="Main navigation">
      <div className="logo">
        <Link to="/#home" aria-label="Positivus home">Positivus</Link>
      </div>
      <div className="nav-links">
        <ul className={`sidebar${sidebarOpen ? " sidebar-open" : ""}`} id="mobile-navigation">
          <li className="sidebar-close">
            <button
              onClick={() => setSidebarOpen(false)}
              id="close-btn"
              type="button"
              aria-label="Close menu"
            >
              <i className="bx bx-x" />
            </button>
          </li>
          {renderLinks(true)}
        </ul>
        <ul className="mainbar">
          {renderLinks()}
        </ul>
        <button
          onClick={() => setSidebarOpen(true)}
          id="home-btn"
          type="button"
          aria-label="Open menu"
          aria-expanded={sidebarOpen}
          aria-controls="mobile-navigation"
        >
          <span className="material-symbols-outlined">menu</span>
        </button>
      </div>
    </nav>
  );
}

export default NavBar;
