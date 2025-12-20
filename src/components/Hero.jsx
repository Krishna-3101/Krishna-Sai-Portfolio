import React, { useState } from "react";
import { useInViewAnimation } from "./useInViewAnimation";
import InteractiveNeuralBackground from "./InteractiveNeuralBackground";

const Hero = ({ registerRef, onViewProjects }) => {
  const [ref, isVisible] = useInViewAnimation();
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = (e) => {
    setIsDownloading(true);
    // Reset after animation completes
    setTimeout(() => {
      setIsDownloading(false);
    }, 2000);
  };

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
            className={`btn btn--secondary ${isDownloading ? "btn--downloading" : ""}`}
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            onClick={handleDownload}
          >
            {isDownloading ? (
              <>
                <span className="btn__spinner"></span>
                <span>Downloading...</span>
              </>
            ) : (
              "Download Resume"
            )}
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


