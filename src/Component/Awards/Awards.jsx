import React from "react";
import "./Awards.css";

const awards = [
  {
    icon: "🏆",
    title: "Best Team Player 2025",
    desc: "Recognised as Best Team Player at QuantumSpark Technologies for outstanding collaboration, consistent delivery, and positive impact across cross-functional teams.",
  },
  {
    icon: "🚀",
    title: "3 Production Apps",
    desc: "Successfully shipped 3 production-grade applications across real estate, fintech, and e-commerce domains serving real users end-to-end.",
  },
  {
    icon: "⭐",
    title: "Client Satisfaction",
    desc: "Received outstanding client testimonials and consistent positive feedback for delivering high-quality, production-ready applications.",
  },
];

export default function Awards() {
  return (
    <section className="awards-section py-5">
      <div className="container">

        {/* Header */}
        <div className="text-center mb-5">
          <span className="awards-tag">• RECOGNITION</span>
          <h2 className="awards-title">Achievements &amp; Awards</h2>
          <div className="awards-divider"></div>
        </div>

        {/* Cards */}
        <div className="row g-4 justify-content-center">
          {awards.map((award, index) => (
            <div className="col-12 col-md-4" key={index}>
              <div className="award-card text-center">
                <div className="award-icon-wrap">
                  <span className="award-icon">{award.icon}</span>
                </div>
                <h5 className="award-title">{award.title}</h5>
                <p className="award-desc">{award.desc}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}