import React from "react";
import "./Feedback.css";

const testimonials = [
  {
    text: "I highly recommend Mohan B for his exceptional commitment and ownership towards his work. His hunger for learning and exploration truly sets him apart. He is a quick learner who adapts fast to new technologies and never hesitates to step out of his comfort zone.",
    name: "Rajesh ",
    role: "Founder,CEO , QunatumSpark Tech.pvt ltd",
    initial: "R",
  },
  {
    text: "I've had the opportunity to work with Mohan B, and I strongly recommend him as a UI Developer. They bring a solid combination of technical skills and design thinking — building interfaces that are not only visually clean but also highly usable and responsive.",
    name: "Rams",
    role: "Founder RK Frames",
    initial: "V",
  },
  {
    text: "I've had the pleasure of working with Mohan B, a talented and dedicated QA Enginner Mindset. His problem-solving skills are outstanding, and his technical expertise is truly impressive across both QA and Frontend development.",
    name: "Ramya Arulmani",
    role: "HR QunatumSpark Tech pvt ltd",
    initial: "V",
  },
  {
    text: "Mohan B's technical skills are truly impressive. He has a deep understanding of programming, problem-solving, and code optimization. I highly recommend him for any technical role that requires expertise in software development, efficient coding practices, and innovative problem-solving.",
    name: "Vinoth Kumar ",
    role: "Co-Founder Tarqdev.com",
    initial: "K",
  },
];

export default function Feedback() {
  return (
    <section className="feedback-section py-5">
      <div className="container">

        {/* Header */}
        <div className="text-center mb-5">
          <span className="fb-tag">• TESTIMONIALS</span>
          <h2 className="fb-title">What People Say</h2>
          <div className="fb-divider"></div>
        </div>

        {/* Grid */}
        <div className="row g-4">
          {testimonials.map((t, i) => (
            <div className="col-12 col-md-6" key={i}>
              <div className="fb-card">
                <span className="fb-quote">"</span>
                <p className="fb-text">{t.text}</p>
                <hr className="fb-hr" />
                <div className="row align-items-center g-0">
                  <div className="col-auto">
                    <div className="fb-avatar">{t.initial}</div>
                  </div>
                  <div className="col ps-3">
                    <p className="fb-name">{t.name}</p>
                    <p className="fb-role">{t.role}</p>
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