import React, { useState } from "react";
import { useInViewAnimation } from "./useInViewAnimation";

const Contact = ({ registerRef }) => {
  const [ref, isVisible] = useInViewAnimation();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Demo behavior only
    console.log("Contact form submitted:", form);
    setStatus("Message sent (demo). Thank you for reaching out!");
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setStatus(""), 4000);
  };

  return (
    <section
      id="contact"
      ref={(el) => {
        registerRef(el);
        ref.current = el;
      }}
      className={`section contact ${isVisible ? "is-visible" : ""}`}
    >
      <div className="section__inner section__inner--narrow">
        <h2 className="section__title">Contact</h2>
        <p className="section__lead">
          Let&apos;s build something together. I&apos;m open to internships,
          research collaborations, and full-stack or data-driven projects.
        </p>

        <div className="contact__grid">
          <div className="contact__info">
            <p>
              <strong>Email:</strong>{" "}
              <a href="mailto:krishnasai.ma@gwmail.gwu.edu">
                krishnasai.ma@gwmail.gwu.edu
              </a>
            </p>
            <p>
              <strong>Location:</strong> Arlington, VA
            </p>
            <p>
              <strong>LinkedIn:</strong>{" "}
              <a
                href="https://linkedin.com/in/krishnasaima"
                target="_blank"
                rel="noreferrer"
              >
                linkedin.com/in/krishnasaima
              </a>
            </p>
          </div>

          <form className="contact__form" onSubmit={handleSubmit}>
            <div className="form__row">
              <label className="form__label" htmlFor="name">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                className="form__input"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form__row">
              <label className="form__label" htmlFor="email">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                className="form__input"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form__row">
              <label className="form__label" htmlFor="message">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                className="form__input form__input--textarea"
                rows="4"
                value={form.message}
                onChange={handleChange}
                required
              />
            </div>
            <button type="submit" className="btn btn--primary form__submit">
              Send Message
            </button>
            {status && <p className="form__status">{status}</p>}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;


