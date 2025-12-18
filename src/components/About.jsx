import React from "react";
import { useInViewAnimation } from "./useInViewAnimation";

const About = ({ registerRef }) => {
  const [ref, isVisible] = useInViewAnimation();

  return (
    <section
      id="about"
      ref={(el) => {
        registerRef(el);
        ref.current = el;
      }}
      className={`section section--alt about ${
        isVisible ? "is-visible" : ""
      }`}
    >
      <div className="section__inner">
        <h2 className="section__title">About</h2>
        <div className="about__grid">
          <div className="about__bio">
            <p>
              I am a Master's student in Computer Science at The George Washington University (GPA 3.73/4.0), passionate about building full-stack applications, intelligent systems, and high-impact software that solves real problems. I enjoy taking ideas from concept to deployment, and I'm especially drawn to projects that involve data, automation, and applied machine learning.
            </p>
            <p>
              Before GWU, I completed my Bachelor's in Electronics and Instrumentation at Sri Sairam Engineering College (CGPA 8.69/10). My academic interests include machine intelligence, algorithms, cognitive systems, and data-driven problem solving. Over time, I've strengthened my fundamentals in data structures, discrete mathematics, and system-level thinking, which help me approach engineering challenges with both logic and creativity.
            </p>
            <p>
              I've independently built and delivered multiple end-to-end projects—such as a production-grade Delivery Challan Management System for a jewelry business, a FastAPI–React solar mapping platform using the Google Solar API, and intelligent multimodal ML systems. These experiences taught me how to own the full development lifecycle: gathering requirements, architecting the solution, designing intuitive interfaces, writing scalable backend logic, managing databases, and deploying reliable applications that people actually use.
            </p>
            <p>
              Outside academics, I actively participate in IEEE events, hackathons, and campus organizations, and I enjoy collaborating with researchers, entrepreneurs, and early-stage teams. I'm known for being highly adaptable and self-driven, with strong communication skills, attention to detail, and a constant desire to learn. Whether I'm working independently or with a team, I bring curiosity, ownership, and a mindset focused on delivering real value.
            </p>
          </div>
          <div className="about__facts">
            <ul className="about__list">
              <li>
                <span className="about__label">Current role</span>
                <span className="about__value">MS CS Student</span>
              </li>
              <li>
                <span className="about__label">Location</span>
                <span className="about__value">Arlington, VA</span>
              </li>
              <li>
                <span className="about__label">Interests</span>
                <span className="about__value">
                  Full-stack development, machine learning, artificial intelligence, data science, cloud computing, geospatial/mapping technologies, human-computer interaction, intelligent automation, distributed systems, API design, computer vision, and building end-to-end real-world applications.
                </span>
              </li>
              <li>
                <span className="about__label">Strengths</span>
                <span className="about__value">
                  Ownership, curiosity, fast learning, problem solving,
                  communication, attention to detail
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;


