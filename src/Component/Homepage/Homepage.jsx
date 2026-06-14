import React from "react";
import profile from "../../assets/Portimg.png";
import resume from "../../assets/Mohan_B.pdf";
import "./Homepage.css";
import { TypeAnimation } from "react-type-animation";
import { useNavigate } from "react-router-dom";
import About from "../About/About";
import Skills from "../Skills/Skills";
import Experince from "../Experince/Experince";
import Project from "../Project/Project";
import Awards from "../Awards/Awards";
import Feedback from "../Feedback/Feedback";
import Education from "../Education/Education";
import Contact from "../Contact/Contact";

export default function Homepage() {
  const navigate = useNavigate();

  return (
    <>
      <div className="container hero-section">
        <div className="row align-items-center">

          <div className="col-lg-8">
            <h1 className="hero-title">
              Ensuring Quality Software Through
              <br />
              Manual Testing, API Testing &
              <br />
              <span>Modern Web Development.</span>
            </h1>

            <p className="hero-subtitle">
              I'm <strong>Mohan B</strong> —
              <TypeAnimation
                sequence={[
                  " QA Engineer",
                  2000,
                  " React Developer",
                  2000,
                  " API Tester",
                  2000,
                  " Frontend Developer",
                  2000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
              />
            </p>

            <div className="skill-tags">
              <span>Manual Testing</span>
              <span>API Testing</span>
              <span>Postman</span>
              <span>Java</span>
              <span>SQL</span>
              <span>React.js</span>
            </div>

            <div className="mt-4">
              {/* View Projects → /projects page */}
              <button
                className="btn-perium text-light me-3 px-4 py-2"
                onClick={() => navigate("/projects")}
              >
                View Projects
              </button>

              {/* Contact Me → /connect page */}
              <button
                className="btn-perium text-light me-3 px-4 py-2"
                onClick={() => navigate("/connect")}
              >
                Contact Me
              </button>

              {/* Resume → new tab la open agum */}
              <a
                href={resume}
                target="_blank"
                rel="noreferrer"
                className="btn-perium text-light px-4 py-2"
                style={{ textDecoration: "none", display: "inline-block" }}
              >
                Resume
              </a>
            </div>
          </div>

          <div className="col-lg-4 text-center">
            <div className="image-wrapper">

              <div className="badge badge-top">
                🟢 Open To Work
              </div>

              <div className="badge badge-right">
                🏆 Best Team Player 2025
              </div>

              <div className="badge badge-bottom">
                🚀 3 Apps Shipped
              </div>

              <img
                src={profile}
                alt="profile"
                className="profile-img"
              />

            </div>
          </div>

        </div>
      </div>

      <About />
      <Skills />
      <Experince />
      <Project />
      <Awards />
      <Feedback />
      <Education />
      <Contact />
    </>
  );
}