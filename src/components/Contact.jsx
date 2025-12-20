import React, { useState } from "react";
import { useInViewAnimation } from "./useInViewAnimation";

const Contact = ({ registerRef }) => {
  const [ref, isVisible] = useInViewAnimation();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  
  // Replace "YOUR_FORM_ID" with your actual Formspree form ID
  // Get it from: https://formspree.io → Sign up → Create form → Copy endpoint
  const FORMSPREE_ENDPOINT = "https://formspree.io/f/xrezpkry";

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus("");

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
          _subject: `Portfolio Contact: Message from ${form.name}`,
        }),
      });

      if (response.ok) {
        setShowSuccess(true);
        setStatus("Message sent successfully! I'll get back to you soon.");
        setForm({ name: "", email: "", message: "" });
        setTimeout(() => {
          setStatus("");
          setShowSuccess(false);
        }, 6000);
      } else {
        const data = await response.json();
        throw new Error(data.error || "Failed to send message");
      }
    } catch (error) {
      console.error("Form submission error:", error);
      setStatus("❌ Failed to send message. Please try again or email me directly.");
      setTimeout(() => setStatus(""), 6000);
    } finally {
      setIsSubmitting(false);
    }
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
            <button 
              type="submit" 
              className={`btn btn--primary form__submit ${isSubmitting ? "btn--loading" : ""} ${showSuccess ? "btn--success" : ""}`}
              disabled={isSubmitting || showSuccess}
            >
              {isSubmitting && (
                <>
                  <span className="btn__spinner"></span>
                  <span>Sending...</span>
                </>
              )}
              {showSuccess && (
                <>
                  <span className="btn__checkmark">✓</span>
                  <span>Sent!</span>
                </>
              )}
              {!isSubmitting && !showSuccess && "Send Message"}
            </button>
            {status && <p className={`form__status ${showSuccess ? "form__status--success" : ""}`}>{status}</p>}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;


