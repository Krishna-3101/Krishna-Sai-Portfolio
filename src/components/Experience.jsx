import React, { useState, useRef } from "react";
import { useInViewAnimation } from "./useInViewAnimation";

const experiences = [
  {
    id: "mc3",
    title: "Software Developer Trainee",
    company: "MC3 Solar",
    location: "Remote · 2025",
    tech: ["Python", "FastAPI", "React", "Leaflet", "PostgreSQL", "GitHub"],
    bullets: [
      "Engineered a production-ready FastAPI microservice that integrates with the Google Solar API, capable of fetching, processing, and serving high-resolution GeoTIFF datasets, including RGB ortho imagery, solar flux layers, rooftop segmentation masks, and monthly/annual irradiance data.",
      "Designed a robust geospatial data pipeline to parse, tile, compress, and stream large raster datasets, enabling fluid visualization on the frontend despite file sizes ranging from 200–400 MB.",
      "Implemented an intelligent caching mechanism that stores processed imagery and metadata after the first API request—dramatically reducing API cost, latency, and redundant computations by serving future requests directly from cached tiles.",
      "Built a fully interactive React + Leaflet.js solar mapping interface with: Smooth pannable and zoomable high-resolution aerial layers; Dynamic overlays for annual and monthly solar irradiance; Adjustable opacity, toggles, and toolbars for map customization; Real-time rendering of heatmaps powered by processed backend raster tiles.",
      "Developed an advanced solar panel placement tool using Leaflet Draw + Turf.js, enabling users to: Draw custom polygons representing rooftop panel layouts; Validate boundaries against roof masks and geometry constraints; Detect shading zones, orientation, and tilt compatibility; Estimate usable rooftop area based on polygon intersections; Calculate expected energy yield using irradiance layers and panel specifications.",
      "Built a Solar Snapshot Generator: A backend utility that compiles all relevant solar data into a structured report; Provides roof geometry, irradiance summary, shading analysis, and estimated annual/monthly production; Generates a packaged JSON response for UI display and downstream analytics.",
      "Optimized high-load scenarios by using: Chunked TIFF streaming; In-memory caching and pre-tiling; Compression algorithms for faster client delivery; Optimized raster reading with GDAL/rasterio.",
      "Collaborated closely with the MC3 Solar team to refine technical requirements, validate irradiance results, and benchmark computation times—ensuring the system is scalable and production-ready for real-world solar estimation workflows.",
    ],
  },
  {
    id: "agora",
    title: "Web Developer / Backend Engineer",
    company: "Agora AI",
    location: "Remote · 2025",
    tech: ["Next.js", "React", "Tailwind", "Framer Motion", "Node.js", "Figma", "GitHub"],
    bullets: [
      "Led the complete redesign and development of the Agora AI website using Next.js, React, Tailwind CSS, and Framer Motion, transforming the brand's visual presence into a modern, high-performance, animation-rich experience.",
      "Built multiple interactive and animated components, including: A hero section with dynamic motion effects, gradient lighting, and layered depth; 3D robot/AI elements, micro-interactions, hover transitions, and scroll-triggered animations; Smooth GSAP-style motion flows, parallax effects, and visually engaging UI elements.",
      "Architected and optimized the frontend structure, implementing reusable components, responsive layouts, and accessibility-friendly design patterns across pages such as Home, About, Services, Pricing, and Contact.",
      "Designed and implemented complex backend features, including: Secure API integration for form submissions and lead collection; Server-side rendering (SSR) for SEO-optimized content; Performance optimization through caching, prefetching, and lazy-loading strategies.",
      "Managed UI/UX consistency by establishing a polished design system: typography scales, color tokens, spacing patterns, and reusable animation presets.",
      "Delivered high-fidelity Figma prototypes for new modules such as interactive neural-network visuals, animated gradients, and AI workflow illustrations.",
      "Collaborated directly with founders to refine branding, content structure, and page storytelling, ensuring the site aligned with Agora AI's positioning in the AI solutions market.",
      "Ensured end-to-end performance: from setting up the initial repo, component structure, routing, and API endpoints to optimizing Lighthouse scores, reducing layout shifts, and improving responsiveness across devices.",
      "Maintained version control, reviewed pull requests, and handled iterative feature updates, bug fixes, and production changes with strong attention to detail and reliability.",
    ],
  },
  {
    id: "sigur",
    title: "Project Assistant – Sigur Center for Asian Studies (Archival Web Project)",
    company: "The George Washington University",
    location: "Washington, DC · Nov 2024 – Present",
    tech: ["WordPress", "HTML", "CSS"],
    bullets: [
      "Led the development of a modern WordPress-based archival website to showcase and preserve a large ethnographic photo collection, ensuring long-term maintainability for researchers and faculty.",
      "Designed the site's information architecture, navigation flow, and metadata structure, enabling intuitive exploration of decades of historical content.",
      "Built custom layouts, category structures, and responsive pages tailored for research workflows, archival review, and public exhibition.",
      "Digitized and organized media assets, optimized image quality, and standardized metadata to improve searchability and cataloging accuracy.",
      "Improved accessibility and usability by applying WCAG-aligned practices, clean typography, and structured content sections.",
      "Worked independently to ship iterative updates, coordinate feedback from the project director and archivists, and refine the site based on academic use cases.",
      "Oversaw the transition from prototype to production-ready deployment, ensuring stability, security, and consistent user experience.",
    ],
  },
  {
    id: "air",
    title: "Software Developer Trainee",
    company: "Air Softwares",
    location: "Chennai, India · Mar 2024 – Jul 2024",
    tech: ["Django", "Python", "JavaScript", "PostgreSQL", "WordPress", "HTML", "CSS", "GitHub"],
    subsections: [
      {
        subtitle: "Used-Car Marketplace Platform",
        bullets: [
          "Built and customized a WordPress-based used-car marketplace with advanced vehicle search, filtering, and responsive UI components.",
          "Designed clean, mobile-friendly layouts, ensuring seamless browsing across devices.",
          "Integrated plugins, custom fields, and dynamic car listings to support image galleries, detailed vehicle pages, and SEO-optimized content.",
          "Managed the full workflow—requirements gathering, development, updates, and client demos—ensuring smooth delivery and strong user experience.",
        ],
      },
      {
        subtitle: "Full-Stack Developer – Delivery Challan Management System",
        bullets: [
          "Architected and developed a production-grade Delivery Challan Management System for a jewelry retail business using Django, JavaScript, HTML/CSS, AJAX, and PostgreSQL.",
          "Designed complex business logic including: Account-wise dynamic DC number generation; Automated packet numbering through modular workflows; Closed/Open status tracking, persisted and updated across the lifecycle; Full auditability with DC history retrieval and structured table views.",
          "Built fully interactive tables with AJAX: Multi-row selection; Account-wise filtering; PDF export & print-ready formatting; Live updates for delivered/closed challans.",
          "Implemented persistent ID and state management to ensure accuracy, even after page reloads or multi-session workflow changes.",
          "Collaborated with stakeholders to refine operational workflows, improve UI responsiveness, and ensure 100% data integrity in production environments.",
          "Delivered the entire system independently, from requirement analysis to final deployment, providing ongoing support and enhancements.",
        ],
      },
    ],
  },
];

// Tech logo URLs from CDN (devicons)
const techLogos = {
  Python: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  FastAPI: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg",
  React: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  Leaflet: "https://www.svgrepo.com/show/353991/leaflet.svg",
  PostgreSQL: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
  GDAL: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg", // No GDAL icon, use Python
  "Next.js": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
  Tailwind: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
  "Framer Motion": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/framermotion/framermotion-original.svg",
  "Node.js": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  Figma: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg",
  WordPress: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-plain.svg",
  PHP: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
  HTML: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  CSS: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  JavaScript: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  Django: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg",
  GitHub: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
};

const Experience = ({ registerRef }) => {
  const [ref, isVisible] = useInViewAnimation();
  const [hoveredId, setHoveredId] = useState(null);
  const detailsRefs = useRef({});

  const handleMouseEnter = (id) => {
    setHoveredId(id);
  };

  const handleMouseLeave = (id) => {
    setHoveredId(null);
    // Reset scroll position on all scrollable bullet lists
    if (detailsRefs.current[id]) {
      const bulletLists = detailsRefs.current[id].querySelectorAll('.exp-item__bullets');
      bulletLists.forEach(list => {
        list.scrollTop = 0;
      });
    }
  };

  return (
    <section
      id="experience"
      ref={(el) => {
        registerRef(el);
        ref.current = el;
      }}
      className={`section experience ${isVisible ? "is-visible" : ""}`}
    >
      <div className="section__inner">
        <h2 className="section__title">Experience</h2>
        <div className="exp-timeline">
          {experiences.map((exp) => (
            <article
              key={exp.id}
              className={`exp-item ${hoveredId === exp.id ? "exp-item--expanded" : ""}`}
              onMouseEnter={() => handleMouseEnter(exp.id)}
              onMouseLeave={() => handleMouseLeave(exp.id)}
            >
              <div className="exp-item__dot" />
              <div className="exp-item__content">
                <div className="exp-item__header">
                  <div className="exp-item__header-left">
                    <h3 className="exp-item__title">{exp.title}</h3>
                    <p className="exp-item__company">{exp.company}</p>
                    <p className="exp-item__location">{exp.location}</p>
                  </div>
                  {exp.tech && (
                    <div className="exp-item__tech">
                      {exp.tech.map((t, i) => (
                        <span key={i} className="exp-item__tech-icon-wrap">
                          <img
                            src={techLogos[t]}
                            alt={t}
                            className="exp-item__tech-icon"
                          />
                          <span className="exp-item__tech-tooltip">{t}</span>
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                <div 
                  className="exp-item__details"
                  ref={(el) => (detailsRefs.current[exp.id] = el)}
                >
                  {exp.bullets && (
                    <ul className="exp-item__bullets">
                      {exp.bullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  )}
                  {exp.subsections &&
                    exp.subsections.map((sub, idx) => (
                      <div key={idx} className="exp-item__subsection">
                        <h4 className="exp-item__subtitle">{sub.subtitle}</h4>
                        <ul className="exp-item__bullets">
                          {sub.bullets.map((b, i) => (
                            <li key={i}>{b}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
