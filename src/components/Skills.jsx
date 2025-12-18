import React, { useState } from "react";
import { useInViewAnimation } from "./useInViewAnimation";

// All tech icons for the floating marquee
const allTechIcons = [
  { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
  { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
  { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
  { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
  { name: "Django", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg" },
  { name: "FastAPI", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg" },
  { name: "Flask", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg" },
  { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
  { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
  { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
  { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
  { name: "CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
  { name: "Tailwind", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
  { name: "Bootstrap", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg" },
  { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
  { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
  { name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
  { name: "Kubernetes", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg" },
  { name: "AWS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg" },
  { name: "TensorFlow", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg" },
  { name: "OpenCV", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opencv/opencv-original.svg" },
  { name: "Pandas", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg" },
  { name: "NumPy", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg" },
  { name: "WordPress", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-plain.svg" },
  { name: "Figma", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
  { name: "VSCode", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" },
  { name: "Linux", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg" },
  { name: "C", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg" },
  { name: "Java", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
];

const skillGroups = [
  {
    title: "Languages",
    items: ["Python", "JavaScript", "HTML", "CSS", "C", "SQL"],
  },
  {
    title: "Frameworks & Libraries",
    items: ["Django", "Flask (comfortable)", "React", "Node.js", "Bootstrap"],
  },
  {
    title: "Databases & Cloud",
    items: ["PostgreSQL", "MySQL", "MongoDB (familiar)", "AWS (basic–intermediate)"],
  },
  {
    title: "Tools & Platforms",
    items: ["Git", "Docker", "Kubernetes", "WordPress", "Photoshop"],
  },
  {
    title: "Analytics & Office",
    items: ["Excel", "PowerPoint", "Word", "Power BI", "Tableau (basic)"],
  },
  {
    title: "Other",
    items: ["Data analysis", "Process mapping", "Technical documentation"],
  },
  {
    title: "Soft Skills",
    items: [
      "Ownership",
      "Curiosity",
      "Fast learner",
      "Problem solving",
      "Communication",
      "Adaptability",
      "Ethics & integrity",
    ],
  },
];

const Skills = ({ registerRef }) => {
  const [ref, isVisible] = useInViewAnimation();
  const [isPaused, setIsPaused] = useState(false);

  // Duplicate icons for seamless loop
  const marqueeIcons = [...allTechIcons, ...allTechIcons];

  return (
    <section
      id="skills"
      ref={(el) => {
        registerRef(el);
        ref.current = el;
      }}
      className={`section section--alt skills ${isVisible ? "is-visible" : ""}`}
    >
      <div className="section__inner">
        <h2 className="section__title">Skills</h2>

        {/* Floating Tech Marquee */}
        <div
          className="skills-marquee"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="skills-marquee__wrapper">
            <div className={`skills-marquee__track ${isPaused ? "skills-marquee__track--paused" : ""}`}>
              {marqueeIcons.map((tech, i) => (
                <div key={i} className="skills-marquee__item">
                  <img src={tech.icon} alt={tech.name} className="skills-marquee__icon" />
                  <span className="skills-marquee__tooltip">{tech.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Skill Groups */}
        <div className="grid grid--skills">
          {skillGroups.map((group) => (
            <article key={group.title} className="card card--pills">
              <h3 className="card__title">{group.title}</h3>
              <div className="pill-row">
                {group.items.map((item) => (
                  <span key={item} className="pill">
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
