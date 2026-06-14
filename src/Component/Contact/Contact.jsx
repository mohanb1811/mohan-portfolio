import React, { useState } from "react";
import { MdEmail, MdLocationOn } from "react-icons/md";
import { FaPhone, FaLinkedinIn } from "react-icons/fa";
import "./Contact.css";

const contactInfo = [
  {
    icon: <MdEmail />,
    label: "Email",
    value: "mohanb18072003@gmail.com",
    href: "mailto:mohanb18072003@gmail.com",
  },
  {
    icon: <FaPhone />,
    label: "Phone",
    value: "+91 9440990630 / 7032459407",
    href: "tel:+919440990630",
  },
  {
    icon: <MdLocationOn />,
    label: "Location",
    value: "Chennai, Tamil Nadu, India",
    href: null,
  },
  {
    icon: <FaLinkedinIn />,
    label: "LinkedIn",
    value: "linkedin.com/in/mohan-b-012586217",
    href: "https://www.linkedin.com/in/mohan-b-012586217/",
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const res = await fetch("https://formspree.io/f/mykabopv", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
        }),
      });

      if (res.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="contact-section py-5">
      <div className="container">

        {/* Header */}
        <div className="text-center mb-5">
          <span className="ct-tag">• GET IN TOUCH</span>
          <h2 className="ct-title">Let's Work Together</h2>
          <div className="ct-divider"></div>
          <p className="ct-subtitle">
            Have a project in mind or looking for a QA Engineer & Developer? Let's connect.
          </p>
        </div>

        <div className="row g-4 align-items-start">

          {/* Left — Contact Info */}
          <div className="col-12 col-md-5">
            <div className="row g-3">
              {contactInfo.map((info, i) => (
                <div className="col-12" key={i}>
                  <div className="ct-info-card">
                    <div className="ct-info-icon">{info.icon}</div>
                    <div>
                      <p className="ct-info-label">{info.label}</p>
                      {info.href ? (
                        <a href={info.href} className="ct-info-value" target="_blank" rel="noreferrer">
                          {info.value}
                        </a>
                      ) : (
                        <p className="ct-info-value">{info.value}</p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Form */}
          <div className="col-12 col-md-7">
            <form onSubmit={handleSubmit}>
              <div className="row g-3">

                <div className="col-12 col-sm-6">
                  <label className="ct-label">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    className="ct-input"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-12 col-sm-6">
                  <label className="ct-label">Email</label>
                  <input
                    type="email"
                    name="email"
                    className="ct-input"
                    placeholder="Your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-12">
                  <label className="ct-label">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    className="ct-input"
                    placeholder="Project inquiry"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-12">
                  <label className="ct-label">Message</label>
                  <textarea
                    name="message"
                    className="ct-input ct-textarea"
                    placeholder="Tell me about your project..."
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-12">
                  <button
                    type="submit"
                    className="ct-btn w-100"
                    disabled={status === "sending"}
                  >
                    {status === "sending" ? "⏳ Sending..." : "✈ Send Message"}
                  </button>
                </div>

                {status === "success" && (
                  <div className="col-12">
                    <div className="ct-alert ct-alert--success">
                      ✅ Message sent! I'll get back to you soon.
                    </div>
                  </div>
                )}
                {status === "error" && (
                  <div className="col-12">
                    <div className="ct-alert ct-alert--error">
                      ❌ Something went wrong. Please try again or email me directly.
                    </div>
                  </div>
                )}

              </div>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}