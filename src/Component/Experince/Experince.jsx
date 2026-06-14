import React from "react";
import "./Experince.css";

const experiences = [
  {
    period: "JULY 2024 — FEB 2026",
    title: "Junior Software Engineer",
    company: "QuantumSpark Technologies Pvt. Ltd",
    location: "Chennai, India · Full-time",
    points: [
      "Analysed business requirements and prepared detailed test scenarios and test cases for functional, regression, and UI testing modules.",
      "Executed Manual Testing on end-to-end user journeys including login, property listing, inquiry submissions, and admin panel workflows.",
      "Conducted API Testing using Postman to validate REST API request/response payloads, HTTP status codes, and data integrity.",
      "Performed Flow Testing to verify complete user journeys and identify broken workflows across the application.",
      "Executed cross-browser and responsive UI testing for React.js components, identifying layout and compatibility defects.",
      "Developed the FAQ Module using React.js, ensuring responsive design and contributed to API integration and testing for 2 additional modules.",
      "Participated in Regression Testing cycles after bug fixes to validate system stability and adherence to project quality standards.",
    ],
    tags: ["Manual Testing", "API Testing", "Postman", "React.js", "Regression Testing", "Smoke Testing",
        "Sanity Testing","White Box Testing","Black Box Testing","E2E Testing","UI Testing"
    ],
  },
  {
    period: "JAN 2024 — JUNE 2024",
    title: "QA & Frontend Intern",
    company: "TarQDev.com",
    location: "Remote · Internship",
    points: [
      "Performed Manual & Functional Testing on complete e-commerce workflows: Login, Product Search, Add to Cart, Checkout, and Payment Flow.",
      "Conducted Flow Testing to validate uninterrupted end-to-end user journey across all critical application modules.",
      "Executed UI Testing to verify layout, responsiveness, and cross-browser compatibility across multiple browsers and screen sizes.",
      "Identified, documented, and tracked defects using bug reporting tools; collaborated with developers for resolution and retest verification.",
      "Validated API responses and backend-to-frontend integration using Postman; ensured data consistency across layers.",
      "Developed and modified UI components using React.js, implemented form validations, and improved user experience in frontend screens.",
    ],
    tags: ["React.js", "UI","Smoke Testing ", "HTML","CSS", "API Teating", "Regression Testing","Postman"],
  },
];

export default function Experience() {
  return (
    <section className="experience-section py-5">
      <div className="container">

        {/* Header */}
        <div className="text-center mb-5">
          <span className="exp-tag">CAREER JOURNEY</span>
          <h2 className="exp-title">Professional Experience</h2>
          <div className="exp-divider"></div>
        </div>

        {/* Timeline */}
        <div className="row">
          <div className="col-12">
            <div className="timeline">
              {experiences.map((exp, index) => (
                <div className="timeline-item row" key={index}>

                  {/* Dot + Line col */}
                  <div className="col-auto timeline-marker-col">
                    <div className="timeline-dot"></div>
                    {index < experiences.length - 0 && (
                      <div className="timeline-line"></div>
                    )}
                  </div>

                  {/* Content col */}
                  <div className="col timeline-content-col pb-5">
                    <p className="exp-period">{exp.period}</p>
                    
                      <div className="row align-items-start mb-2">
                        <div className="col">
                          <h5 className="exp-role">{exp.title}</h5>
                          <p className="exp-company">{exp.company}</p>
                          <p className="exp-location">
                            <span className="location-icon">&#9679;</span>
                            {exp.location}
                          </p>
                        </div>
                      </div>

                      <ul className="exp-points">
                        {exp.points.map((point, i) => (
                          <li key={i}>{point}</li>
                        ))}
                      </ul>

                      <hr className="exp-divider-line" />

                      <div className="row">
                        <div className="col">
                          <div className="exp-tags">
                            {exp.tags.map((tag) => (
                              <span className="exp-pill" key={tag}>{tag}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                  
                  </div>

                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}