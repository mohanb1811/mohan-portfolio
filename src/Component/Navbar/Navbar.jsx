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
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  return (
    <>
      <nav className="navbar custom-navbar">
        <div className="container-fluid px-4">
          {/* Brand */}
          <Link className="navbar-brand custom-brand" to="/">
            Mohan B
          </Link>

          {/* Mobile toggler — visible only on small screens */}
          <button
            className="navbar-toggler d-lg-none custom-toggler"
            type="button"
            onClick={handleShow}
            aria-label="Open navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Desktop links — hidden on mobile */}
          <div className="d-none d-lg-flex">
            <ul className="navbar-nav flex-row ms-auto gap-1">
              {navLinks.map((link) => (
                <li className="nav-item" key={link.label}>
                  <Link
                    to={link.to}
                    className={`nav-link custom-link ${
                      location.pathname === link.to ? "active-link" : ""
                    }`}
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

      {/* ── Bootstrap Offcanvas (mobile only) ── */}
      {/* Backdrop */}
      {show && (
        <div
          className="offcanvas-backdrop fade show"
          onClick={handleClose}
        ></div>
      )}

      <div
        className={`offcanvas offcanvas-end custom-offcanvas ${show ? "show" : ""}`}
        tabIndex="-1"
        aria-label="Navigation menu"
      >
        {/* Offcanvas header */}
        <div className="offcanvas-header custom-offcanvas-header">
          <Link
            className="offcanvas-title custom-brand"
            to="/"
            onClick={handleClose}
          >
            Mohan B
          </Link>
          <button
            type="button"
            className="btn-close btn-close-white"
            onClick={handleClose}
            aria-label="Close"
          ></button>
        </div>

        {/* Offcanvas body */}
        <div className="offcanvas-body custom-offcanvas-body">
          <ul className="navbar-nav">
            {navLinks.map((link) => (
              <li className="nav-item" key={link.label}>
                <Link
                  to={link.to}
                  className={`nav-link custom-link-mobile ${
                    location.pathname === link.to ? "active-link-mobile" : ""
                  }`}
                  onClick={handleClose}
                >
                  {link.label}
                  {location.pathname === link.to && (
                    <span className="active-underline-mobile"></span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}