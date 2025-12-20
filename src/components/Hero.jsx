import React, { useState, useEffect, useRef } from "react";
import { useInViewAnimation } from "./useInViewAnimation";
import InteractiveNeuralBackground from "./InteractiveNeuralBackground";

const Hero = ({ registerRef, onViewProjects }) => {
  const [ref, isVisible] = useInViewAnimation();
  const sectionRef = useRef(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [showHint, setShowHint] = useState(true);
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    // Hide hint after 30 seconds
    const timer = setTimeout(() => {
      setShowHint(false);
    }, 30000);

    // Track click and drag interaction
    let isMouseDown = false;
    let hasDragged = false;
    let startX = 0;
    let startY = 0;

    const handleMouseDown = (e) => {
      isMouseDown = true;
      hasDragged = false;
      startX = e.clientX;
      startY = e.clientY;
    };

    const handleMouseMove = (e) => {
      if (isMouseDown) {
        // Check if mouse has moved significantly (dragging)
        const deltaX = Math.abs(e.clientX - startX);
        const deltaY = Math.abs(e.clientY - startY);
        if (deltaX > 5 || deltaY > 5) {
          hasDragged = true;
          if (!hasInteracted) {
            setHasInteracted(true);
            setShowHint(false);
          }
        }
      }
    };

    const handleMouseUp = () => {
      // If clicked but didn't drag, also hide the hint
      if (isMouseDown && !hasInteracted) {
        setHasInteracted(true);
        setShowHint(false);
      }
      isMouseDown = false;
      hasDragged = false;
    };

    const heroSection = sectionRef.current;
    if (heroSection) {
      heroSection.addEventListener("mousedown", handleMouseDown);
      heroSection.addEventListener("mousemove", handleMouseMove);
      heroSection.addEventListener("mouseup", handleMouseUp);
      heroSection.addEventListener("mouseleave", handleMouseUp);
    }

    return () => {
      clearTimeout(timer);
      if (heroSection) {
        heroSection.removeEventListener("mousedown", handleMouseDown);
        heroSection.removeEventListener("mousemove", handleMouseMove);
        heroSection.removeEventListener("mouseup", handleMouseUp);
        heroSection.removeEventListener("mouseleave", handleMouseUp);
      }
    };
  }, [hasInteracted]);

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
        sectionRef.current = el;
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
      {showHint && (
        <div className="hero__hint">
          <span className="hero__hint-icon">🖱️</span>
          <span className="hero__hint-arrows">↔ ↕</span>
        </div>
      )}
    </section>
  );
};

export default Hero;


