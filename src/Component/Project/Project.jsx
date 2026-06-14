import React, { useState } from "react";
import "./Project.css";

import bankloanImg from "../../assets/Bankloanai.png";
import rkframesImg from "../../assets/Rk Frames.png";
import agiImg from "../../assets/AGI Housing.png";
import hairproImg from "../../assets/Hairpro.png";

const projects = [
  {
    id: 1,
    badge: "REAL ESTATE",
    title: "AGI Housing",
    subtitle: "Real Estate Platform",
    description:
      "A direct property platform connecting buyers, sellers, and renters without middlemen. Browse verified listings, schedule visits, and close deals directly — no brokerage fees.",
    stats: [
      { icon: "", label: "Direct Listings" },
      { icon: "", label: "Smart Search" },
      { icon: "", label: "Owner Connect" },
    ],
    tags: ["React.js", ".Net", "MySQL", "Azure", "Bootstrap"],
    live: null,
    image: agiImg,
    initials: "AGI",
    color: "#1a3c5e",
  },
  {
    id: 2,
    badge: "E-COMMERCE",
    title: "RK Frames",
    subtitle: "Photo Frame E-Commerce",
    description:
      "Full-stack custom photo frame e-commerce platform with 500+ product listings, RBAC admin panel, and JWT-secured authentication serving 1,000+ users.",
    stats: [
      { icon: "", label: "500+ Products" },
      { icon: "", label: "15+ REST APIs" },
      { icon: "", label: "1,000+ Users" },
    ],
    tags: ["React.js", "Node.js", "Bootstrap", "MySQL", "AWS"],
    live: "https://rkframes.com",
    image: rkframesImg,
    initials: "RKF",
    color: "#2c5f2e",
  },
  {
    id: 3,
    badge: "AYURVEDIC",
    title: "Kritveda Hair Powder",
    subtitle: "Product Landing Page",
    description:
      "A natural Ayurvedic hair care product landing page highlighting key benefits, ingredients, and usage. Visually engaging UI with handcrafted branding, optimised for customer trust and conversion.",
    stats: [
      { icon: "🌿", label: "Herbal Formula" },
      { icon: "", label: "Custom Branding" },
      { icon: "", label: "Responsive UI" },
    ],
    tags: ["React.js", "CSS3", "MySQL", "AWS", "Bootstrap"],
    live: "https://kritvedahair.onrender.com",
    image: hairproImg,
    initials: "KHP",
    color: "#5c3d2e",
  },
  {
    id: 4,
    badge: "FINTECH",
    title: "BankLoanAI",
    subtitle: "AI-Powered Loan Platform",
    description:
      "Platform to apply, track, and manage personal and business loans. AI suggests loan eligibility, compares bank interest rates and timelines, and our calling team verifies documents before routing users to the best-fit bank.",
    stats: [
      { icon: "", label: "AI Eligibility" },
      { icon: "", label: "Multi-Bank Compare" },
      { icon: "", label: "Doc Automation" },
    ],
    tags: ["React.js", ".Net", "Azure", "MySQL", "AI/ML"],
    live: "https://bankloanai.com/",
    image: bankloanImg,
    initials: "BLA",
    color: "#1b3a6b",
  },
];

export default function Project() {
  const [hovered, setHovered] = useState(null);

  return (
    <section className="project-section py-5">
      <div className="container">

        {/* Header */}
        <div className="text-center mb-5">
          <span className="proj-tag">✦ FEATURED WORK</span>
          <h2 className="proj-title">Projects That Drive Impact</h2>
          <p className="proj-subtitle">
            Production-grade applications serving real users across real estate,
            fintech, e-commerce, and SaaS.
          </p>
        </div>

        {/* Grid */}
        <div className="row g-4">
          {projects.map((proj) => (
            <div className="col-12 col-md-6" key={proj.id}>
              <div
                className={`proj-card ${hovered === proj.id ? "proj-card--hovered" : ""}`}
                onMouseEnter={() => setHovered(proj.id)}
                onMouseLeave={() => setHovered(null)}
              >
                {/* Image area */}
                <div
                  className="proj-image"
                  style={!proj.image ? { background: proj.color } : {}}
                >
                  {proj.image ? (
                    <img
                      src={proj.image}
                      alt={proj.title}
                      className="proj-img"
                    />
                  ) : (
                    <span className="proj-initials">{proj.initials}</span>
                  )}

                  <span className="proj-badge">{proj.badge}</span>

                  {proj.live && (
                    <a
                      href={proj.live}
                      target="_blank"
                      rel="noreferrer"
                      className="proj-live-btn"
                    >
                      ↗ Live
                    </a>
                  )}
                </div>

                {/* Body */}
                <div className="proj-body">
                  <h5 className="proj-name">{proj.title}</h5>
                  <p className="proj-sub">{proj.subtitle}</p>
                  <p className="proj-desc">{proj.description}</p>

                  {/* Stats */}
                  <div className="row g-2 mb-3">
                    {proj.stats.map((s, i) => (
                      <div className="col-auto" key={i}>
                        <span className="proj-stat">
                          {s.icon} {s.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  <hr className="proj-hr" />

                  {/* Tags */}
                  <div className="row">
                    <div className="col">
                      <div className="proj-tags">
                        {proj.tags.map((tag) => (
                          <span className="proj-pill" key={tag}>{tag}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}