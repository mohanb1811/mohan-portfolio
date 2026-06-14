import React from "react";
import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaBootstrap,
  FaJava,
  FaGitAlt,
  FaJira,
} from "react-icons/fa";
import { SiPostman, SiMysql, SiSelenium } from "react-icons/si";
import "./Skills.css";

const skillGroups = [
  {
    label: "Frontend Development",
    skills: [
      { icon: <FaReact />, name: "React.js" },
      { icon: <FaHtml5 />, name: "HTML5" },
      { icon: <FaCss3Alt />, name: "CSS3" },
      { icon: <FaBootstrap />, name: "Bootstrap" },
    ],
  },
  {
    label: "Testing Expertise",
    skills: [
      { name: "Manual Testing" },
      { name: "API Testing" },
      { name: "Regression Testing" },
      { name: "Smoke Testing" },
      { name: "Sanity Testing" },
      { name: "Functional Testing" },
      { name: "Integration Testing" },
      { name: "End-to-End Testing" },
      { name: "Black Box Testing" },
      { name: "White Box Testing" },
    ],
  },
  {
    label: "Tools & Platforms",
    skills: [
      { icon: <SiPostman />, name: "Postman" },
      { icon: <SiSelenium />, name: "Selenium" },
      { icon: <FaGitAlt />, name: "Git" },
      { icon: <FaJira />, name: "Jira" },
    ],
  },
  {
    label: "Programming Languages",
    skills: [
      { icon: <FaJava />, name: "Java" },
      { icon: <SiMysql />, name: "SQL" },
    ],
  },
  {
    label: "Methodologies",
    skills: [
      { name: "Agile" },
      { name: "Scrum" },
      { name: "SDLC" },
      { name: "STLC" },
      { name: "Defect Lifecycle" },
    ],
  },
];

export default function Skills() {
  return (
    <section className="skills-section py-5">
      <div className="container">

        <div className="text-center mb-5">
          <span className="skill-tag">TECHNICAL ARSENAL</span>
          <h2 className="skills-title">Skills & Technologies</h2>
          <p className="skills-subtitle">
            A comprehensive toolkit for Quality Assurance, API Testing and
            Modern Web Development.
          </p>
        </div>

        <div className="skills-groups">
          {skillGroups.map((group) => (
            <div className="skill-group" key={group.label}>
              <p className="group-label">{group.label}</p>
              <div className="pills-row">
                {group.skills.map((skill) => (
                  <span className="pill" key={skill.name}>
                    {skill.icon && (
                      <span className="pill-icon">{skill.icon}</span>
                    )}
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}