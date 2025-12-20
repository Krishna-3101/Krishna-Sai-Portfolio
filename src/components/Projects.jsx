import React, { useState, useRef } from "react";
import { useInViewAnimation } from "./useInViewAnimation";

const projects = [
  {
    id: "faers",
    title: "FAERS Drug Safety & Pharmacovigilance Analysis",
    tagline: "Full-stack analytics for FDA adverse event data",
    tech: ["Python", "FastAPI", "React", "DuckDB", "Pandas"],
    link: "https://github.com/Krishna-3101/Faers-Drug-Safety-Analysis.git",
    summary:
      "Developed a full-stack web application for analyzing FDA Adverse Event Reporting System (FAERS) data to identify drug safety signals and adverse reaction patterns.",
    bullets: [
      "Built an ETL pipeline to extract, transform, and load raw FAERS ASCII data files (7 tables) into optimized Parquet format for fast analytical queries.",
      "Implemented market-basket analysis (Association Rule Mining) to discover co-occurring adverse events with support, confidence, and lift metrics.",
      "Developed a synergy scoring algorithm for drug interaction detection using probabilistic independence models.",
      "Built comprehensive dose-response analysis with dose normalization, outlier detection (IQR/MAD), Spearman correlation, and Poisson/Negative Binomial regression.",
      "Designed RESTful API endpoints using FastAPI with DuckDB for high-performance analytical SQL queries.",
      "Built a React dashboard with Plotly.js visualizations including dose-response curves, symptom frequency charts, and drug interaction heatmaps.",
    ],
  },
  {
    id: "weather",
    title: "Weather Application",
    tagline: "Real-time weather data with multi-format export",
    tech: ["Django", "Python", "JavaScript", "Bootstrap", "SQLite", "HTML", "CSS"],
    link: "https://github.com/Krishna-3101/Weather-Application.git",
    summary:
      "A full-stack weather application built with Django that provides real-time weather data, 5-day forecasts, and weather record management using Google Maps Geocoding and Open-Meteo APIs.",
    bullets: [
      "Fetches current weather conditions, 5-day forecasts, and historical data using RESTful API integrations with Google Maps Geocoding API and Open-Meteo Weather API.",
      "Supports multiple location input types (city names, zip codes, GPS coordinates, landmarks) with automatic geocoding.",
      "Full CRUD operations for weather records with SQLite database persistence.",
      "Multi-format data export supporting JSON, CSV, PDF, Excel (.xlsx), and Markdown formats using ReportLab and OpenPyXL.",
      "Advanced features: Search functionality with Django Q objects, pagination, comprehensive form validation, and GPS-based location detection.",
      "Responsive frontend built with HTML5, CSS3, JavaScript, and Bootstrap 5, featuring dynamic weather icons and interactive UI components.",
      "Backend architecture using Django 4.2.7 with Django REST Framework, implementing MVC architecture, custom model methods, and RESTful API endpoints.",
    ],
  },
  {
    id: "workout",
    title: "Personalized Workout Recommendation System",
    tagline: "AI-powered multi-output fitness & exercise recommendation engine",
    tech: ["Python", "Pandas", "NumPy", "Scikit-learn"],
    summary:
      "Developed a machine learning–driven system that generates personalized workout recommendations based on user demographics, health indicators, and BMI data using multi-output classification and collaborative filtering.",
    bullets: [
      "Implemented a MultiOutputClassifier with Logistic Regression for multi-label workout prediction (fitness goals, workout categories, specific exercises, required equipment).",
      "Built a KNN-based collaborative filtering module to recommend exercises from similar user profiles.",
      "Preprocessed data using One-Hot Encoding, Label Encoding, and StandardScaler for numerical normalization.",
      "Evaluated model performance using accuracy metrics, precision/recall/F1 reports, and overfitting diagnostics.",
      "Added a real-time manual user input interface enabling instant personalized workout plan generation.",
      "Utilized a real-world fitness dataset containing demographic, medical, and BMI information.",
      "A complete end-to-end ML project combining supervised learning, collaborative filtering, and real-time prediction for personalized fitness planning.",
    ],
  },
  {
    id: "social-media-api",
    title: "Social Media Backend API",
    tagline: "RESTful backend API with authentication and voting system",
    tech: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "JWT"],
    link: "https://github.com/Krishna-3101/Social-Media-Backend-API.git",
    summary:
      "RESTful backend API for a social media platform using FastAPI and PostgreSQL. Implements user authentication, post management, and a voting system.",
    bullets: [
      "Implemented secure authentication with password hashing and JWT token generation.",
      "Developed role-based access control ensuring users can only modify their own posts.",
      "Designed normalized database schema with proper relationships and constraints.",
      "Built scalable API with query optimization using SQL joins and aggregations for vote counting.",
      "Utilized dependency injection for database sessions and authentication verification.",
      "Configured environment-based settings management for secure configuration handling.",
    ],
  },
  {
    id: "emotion",
    title: "Multimodal Emotion Recognition for Sports Persons",
    tagline: "CNN-based multimodal ML system",
    tech: ["Python", "TensorFlow", "OpenCV", "Scikit-learn"],
    summary:
      "Designed an ML system to monitor mental fitness of athletes using facial emotion recognition, speech emotion recognition, and pose/posture analysis.",
    bullets: [
      "Combined facial emotion recognition (FER), speech emotion recognition (SER), and pose/posture analysis using CNNs and MFCC features.",
      "Achieved over 80% end-to-end accuracy using transfer learning and grid-search hyperparameter tuning.",
      "Originally targeted at astronauts for cognitive monitoring, later adapted for athlete mental fitness assessment.",
      "Integrated multiple modalities for robust emotion detection in high-stress sports environments.",
    ],
  },
  {
    id: "sdg",
    title: "SDG Metadata Management System",
    tagline: "UN Sustainable Development Goals project catalog",
    tech: ["Python", "Django", "SQLite", "HTML", "CSS"],
    link: "https://github.com/Krishna-3101/SDG.git",
    summary:
      "A full-stack web application for cataloging and searching open-source projects aligned with the UN Sustainable Development Goals (SDGs).",
    bullets: [
      "Built a metadata submission portal with form-based interface for GitHub project details including repository URL, description, and SDG targets (stored as JSON).",
      "Implemented advanced multi-keyword search engine using Django ORM's Q objects for complex filtering across project names, descriptions, and SDG targets.",
      "Added one-click YAML export of project metadata for easy integration with CI/CD pipelines and documentation.",
      "Configured production-ready deployment with Gunicorn WSGI server and Render.yaml for cloud deployment.",
      "Enables researchers and developers to discover and contribute to sustainability-focused open-source projects.",
    ],
  },
  {
    id: "gmail",
    title: "Gmail Email Automation & Rule-Based Processing",
    tagline: "Automated inbox management with Gmail API",
    tech: ["Python", "Gmail API", "MySQL", "OAuth"],
    link: "https://github.com/Krishna-3101/Gmail-API.git",
    summary:
      "Built a Python application that automates Gmail inbox management using the Gmail API and MySQL database.",
    bullets: [
      "Fetches and stores emails from Gmail inbox into MySQL database, extracting key metadata (sender, recipient, subject, date, labels).",
      "Implements a rule-based filtering engine with configurable JSON rules supporting multiple predicates (equals, contains, date-based comparisons).",
      "Automates email actions including marking as read/unread and moving to folders based on rule matches.",
      "Supports flexible rule logic with 'all' (AND) and 'any' (OR) conditions for complex filtering scenarios.",
      "Integrates OAuth 2.0 authentication for secure Gmail API access.",
    ],
  },
  {
    id: "aimancars",
    title: "Aiman Cars – Used-Car Marketplace",
    tagline: "WordPress dealership platform",
    tech: ["WordPress", "PHP", "JavaScript", "CSS"],
    link: "https://aimancars.com",
    summary:
      "Built and customized a WordPress-based used-car marketplace with advanced vehicle search, filtering, and responsive UI.",
    bullets: [
      "Designed clean, mobile-friendly layouts ensuring seamless browsing across devices.",
      "Integrated plugins, custom fields, and dynamic car listings with image galleries and detailed vehicle pages.",
      "Implemented SEO-optimized content structure for better search engine visibility.",
      "Managed full workflow from requirements gathering to client demos and deployment.",
    ],
  },
  {
    id: "fonaroff",
    title: "Fonaroff Photo Archive",
    tagline: "Historical ethnographic photo collection",
    tech: ["WordPress", "PHP", "HTML", "CSS"],
    link: "https://fonaroffphotoarchive.com",
    summary:
      "Led development of a modern WordPress-based archival website to showcase and preserve a large ethnographic photo collection.",
    bullets: [
      "Designed information architecture, navigation flow, and metadata structure for intuitive exploration.",
      "Built custom layouts and category structures tailored for research workflows and public exhibition.",
      "Digitized and organized media assets with standardized metadata for searchability.",
      "Applied WCAG-aligned accessibility practices and clean typography.",
    ],
  },
  {
    id: "websites",
    title: "Other Websites & Web Projects",
    tagline: "Various client websites",
    tech: ["WordPress", "HTML", "CSS", "JavaScript"],
    summary:
      "Developed multiple production websites for healthcare, renewable energy, and software companies.",
    bullets: [
      "putholihealthcare.com – A healthcare services site with appointment booking and service listings.",
      "psychiatristinchennai.com – A mental health consultation platform with doctor profiles and contact forms.",
      "futuregreenenergy.in – A renewable energy solutions site showcasing products and services.",
      "airsoftwares.in – Company profile for Air Softwares with portfolio and contact information.",
    ],
    links: [
      { label: "Putholi Healthcare", url: "https://putholihealthcare.com" },
      { label: "Psychiatrist Chennai", url: "https://psychiatristinchennai.com" },
      { label: "Future Green Energy", url: "https://futuregreenenergy.in" },
      { label: "Air Softwares", url: "https://airsoftwares.in" },
    ],
  },
];

// Tech logo URLs
const techLogos = {
  Python: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  FastAPI: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg",
  React: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  DuckDB: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
  Pandas: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg",
  TensorFlow: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg",
  OpenCV: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opencv/opencv-original.svg",
  "Scikit-learn": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/scikitlearn/scikitlearn-original.svg",
  Django: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg",
  SQLite: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlite/sqlite-original.svg",
  HTML: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  CSS: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  "Gmail API": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg",
  MySQL: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
  OAuth: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg",
  WordPress: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-plain.svg",
  PHP: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
  JavaScript: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  Bootstrap: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg",
  "NumPy": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg",
  "Machine Learning": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg",
  PostgreSQL: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
  SQLAlchemy: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlalchemy/sqlalchemy-original.svg",
  JWT: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/json/json-original.svg",
};

const Projects = ({ registerRef }) => {
  const [ref, isVisible] = useInViewAnimation();
  const [hoveredId, setHoveredId] = useState(null);
  const detailsRefs = useRef({});

  const handleMouseEnter = (id) => {
    setHoveredId(id);
  };

  const handleMouseLeave = (id) => {
    setHoveredId(null);
    // Reset scroll position
    if (detailsRefs.current[id]) {
      detailsRefs.current[id].scrollTop = 0;
    }
  };

  return (
    <section
      id="projects"
      ref={(el) => {
        registerRef(el);
        ref.current = el;
      }}
      className={`section section--alt projects ${isVisible ? "is-visible" : ""}`}
    >
      <div className="section__inner">
        <h2 className="section__title">Projects</h2>
        <div className="proj-grid">
          {projects.map((project) => (
            <article
              key={project.id}
              className={`proj-card ${hoveredId === project.id ? "proj-card--expanded" : ""}`}
              onMouseEnter={() => handleMouseEnter(project.id)}
              onMouseLeave={() => handleMouseLeave(project.id)}
            >
              <div className="proj-card__header">
                <h3 className="proj-card__title">{project.title}</h3>
                <p className="proj-card__tagline">{project.tagline}</p>
                {project.tech && (
                  <div className="proj-card__tech">
                    {project.tech.map((t, i) => (
                      <span key={i} className="proj-card__tech-icon-wrap">
                        <img
                          src={techLogos[t]}
                          alt={t}
                          className="proj-card__tech-icon"
                        />
                        <span className="proj-card__tech-tooltip">{t}</span>
                      </span>
                    ))}
                  </div>
                )}
              </div>
              <p className="proj-card__summary">{project.summary}</p>
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="proj-card__link"
                >
                  🔗 {project.link.replace("https://", "")}
                </a>
              )}
              <div 
                className="proj-card__details"
                ref={(el) => (detailsRefs.current[project.id] = el)}
              >
                <ul className="proj-card__bullets">
                  {project.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
                {project.links && (
                  <div className="proj-card__links">
                    {project.links.map((l, i) => (
                      <a
                        key={i}
                        href={l.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="proj-card__ext-link"
                      >
                        🔗 {l.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
