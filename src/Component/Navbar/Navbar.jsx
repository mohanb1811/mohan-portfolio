import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Skills", to: "/skills" },
  { label: "Experience", to: "/exp" },
  { label: "Projects", to: "/projects" },
  { label: "Achievements", to: "/awards" },
  { label: "Recommendations", to: "/feed-back" },
  { label: "Education", to: "/education" },
  { label: "Contact", to: "/connect" },
];

export default function Navbar() {
  const location = useLocation();
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar navbar-expand-lg custom-navbar">
      <div className="container-fluid px-5">

        {/* Brand */}
        <Link className="navbar-brand custom-brand" to="/">
          Mohan B
        </Link>

        {/* Mobile toggler */}
        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Links */}
        <div className={`collapse navbar-collapse ${open ? "show" : ""}`}>
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            {navLinks.map((link) => (
              <li className="nav-item" key={link.label}>
                <Link
                  to={link.to}
                  className={`nav-link custom-link ${location.pathname === link.to ? "active-link" : ""}`}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                  {location.pathname === link.to && (
                    <span className="active-underline"></span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </nav>
  );
}