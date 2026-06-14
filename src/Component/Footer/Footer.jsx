import React from "react";
import { FaLinkedinIn, FaGithub } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="row align-items-center g-3">

          {/* Left — Name & copyright */}
          <div className="col-12 col-md-4 text-center text-md-start">
            <p className="footer-name">Mohan B</p>
            <p className="footer-copy">© {new Date().getFullYear()} All rights reserved.</p>
          </div>

          {/* Center — tagline */}
          <div className="col-12 col-md-4 text-center">
            <p className="footer-tagline">QA Engineer & Developer</p>
          </div>

          {/* Right — Social icons */}
          <div className="col-12 col-md-4 d-flex justify-content-center justify-content-md-end gap-3">
            <a
              href="https://www.linkedin.com/in/mohan-b-012586217/"
              target="_blank"
              rel="noreferrer"
              className="footer-icon"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn />
            </a>

            <a
              href="mailto:mohanb18072003@gmail.com"
              className="footer-icon"
              aria-label="Email"
            >
              <MdEmail />
            </a>

     
          </div>

        </div>

        {/* Bottom line */}
        <div className="row mt-4">
          <div className="col-12">
            <hr className="footer-hr" />
            <p className="footer-bottom text-center">
              Crafted with ❤️ using React & Bootstrap
            </p>
          </div>
        </div>

      </div>
    </footer>
  );
}