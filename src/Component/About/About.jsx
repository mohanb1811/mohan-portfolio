import React from "react";
import profile2 from "../../assets/Portimg2.jpeg";
import "./About.css";

import {
  FaCircleCheck,
  FaLocationDot,
  FaEnvelope,
  FaLanguage,
  FaBriefcase,
} from "react-icons/fa6";

export default function About() {
  return (
    <section className="about-section container py-5">
      <div className="row align-items-center">

        {/* Left Side Image */}
        <div className="col-lg-5 text-center">
          <div className="about-img-wrapper">
            <img
              src={profile2}
              alt="Mohan"
              className="about-img img-fluid"
            />

            <div className="exp-cards">
              <h2>2+</h2>
              <p>Years Exp</p>
            </div>
          </div>
        </div>

        {/* Right Side Content */}
        <div className="col-lg-7">
          <span className="about-tag">ABOUT ME</span>

          <h2 className="about-title">
            Delivering Quality Software
            <span> Through Testing & Development</span>
          </h2>

          <p className="about-text">
            2+ Years of Experience in Quality Assurance and Frontend
            Development. Skilled in Manual Testing, API Testing,
            Java, SQL, Selenium, React.js and modern web technologies.
          </p>

          <p className="about-text">
            Experienced in creating test cases, identifying defects,
            validating APIs using Postman and building responsive
            user interfaces.
          </p>

          <div className="row mt-4">

            <div className="col-md-6">
              <p>
                <FaCircleCheck className="skill-icon" /> 
                Manual Testing
              </p>

              <p>
                <FaCircleCheck className="skill-icon" /> 
                API Testing (Postman)
              </p>
            </div>

            <div className="col-md-6">
              <p>
                <FaCircleCheck className="skill-icon" /> 
                React.js Development
              </p>

              <p>
                <FaCircleCheck className="skill-icon" /> 
                SQL & Database Testing
              </p>
            </div>

          </div>

          <div className="row mt-4">

            <div className="col-md-6">
              <p>
                <FaLocationDot className="info-icon" />
                <strong> Location:</strong> Chennai, Tamil Nadu
              </p>

              <p>
                <FaBriefcase className="info-icon" />
                <strong> Role:</strong> Junior Software Engineer
              </p>
            </div>

            <div className="col-md-6">
              <p>
                <FaEnvelope className="info-icon" />
                <strong> Email:</strong> mohanb18072003@gmail.com
              </p>

              <p>
                <FaLanguage className="info-icon" />
                <strong> Languages:</strong> English, Tamil, Telugu
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}