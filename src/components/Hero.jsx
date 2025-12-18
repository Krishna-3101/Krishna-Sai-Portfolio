import React from "react";
import { useInViewAnimation } from "./useInViewAnimation";
import InteractiveNeuralBackground from "./InteractiveNeuralBackground";

const Hero = ({ registerRef, onViewProjects }) => {
  const [ref, isVisible] = useInViewAnimation();

  return (
    <section
      id="home"
      ref={(el) => {
        registerRef(el);
        ref.current = el;
      }}
      className={`section hero ${isVisible ? "is-visible" : ""}`}
    >
      <InteractiveNeuralBackground />
      <div className="hero__content">
        <p className="hero__eyebrow">Hi, I&apos;m</p>
        <h1 className="hero__title">
          Krishna Sai Mamandur Amaranarayanan
        </h1>
        <h2 className="hero__subtitle">
          Full-Stack Developer · ML &amp; Data Science Enthusiast
        </h2>
        <p className="hero__description">
          MS Computer Science @ The George Washington University
        </p>

        <div className="hero__actions">
          <button
            className="btn btn--primary"
            onClick={onViewProjects}
          >
            View Projects
          </button>
          <a
            className="btn btn--secondary"
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
          >
            Download Resume
          </a>
        </div>

        <div className="hero__meta">
          <span>📍 Arlington, VA</span>
          <span>·</span>
          <span>
            ✉️{" "}
            <a href="mailto:krishnasai.ma@gwmail.gwu.edu">
              krishnasai.ma@gwmail.gwu.edu
            </a>
          </span>
          <span>·</span>
          <span>
            🔗{" "}
            <a
              href="https://linkedin.com/in/krishnasaima"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </span>
        </div>
      </div>
    </section>
  );
};

export default Hero;


