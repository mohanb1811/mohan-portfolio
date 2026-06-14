import React from "react";
import "./Education.css";

const education = [
  {
    icon: "🎓",
    degree: "Master of Computer Applications",
    college: "Sri Venkateswara University, Tirupati",
    year: "",
  },
  {
    icon: "📘",
    degree: "Bachelor of Commerce (Computer Application)",
    college: "Sri Surya Degree College, Nagari",
    year: "",
  },
  {
    icon: "📗",
    degree: "Higher Secondary — MPC",
    college: "Sri Surya Junior College, Nagari",
    year: "",
  },
];

export default function Education() {
  return (
    <section className="edu-section py-5">
      <div className="container">

        {/* Header */}
        <div className="text-center mb-5">
          <span className="edu-tag">• EDUCATION</span>
          <h2 className="edu-title">Academic Background</h2>
          <div className="edu-divider"></div>
        </div>

        {/* Cards */}
        <div className="row g-4 justify-content-center">
          {education.map((edu, i) => (
            <div className="col-12 col-md-4" key={i}>
              <div className="edu-card">
                <div className="edu-icon-wrap">
                  <span className="edu-icon">{edu.icon}</span>
                </div>
                <h5 className="edu-degree">{edu.degree}</h5>
                <p className="edu-college">{edu.college}</p>
                <p className="edu-year">{edu.year}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}