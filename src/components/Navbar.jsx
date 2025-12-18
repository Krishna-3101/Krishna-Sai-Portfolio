import React, { useState } from "react";

const Navbar = ({ sections, activeSection, onNavClick }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleNavClick = (id) => {
    onNavClick(id);
    setIsOpen(false);
  };

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "research", label: "Research" },
    { id: "skills", label: "Skills" },
    { id: "leadership", label: "Leadership" },
    { id: "achievements", label: "Achievements" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <button
          className="navbar__logo"
          onClick={() => handleNavClick("home")}
          aria-label="Scroll to top"
        >
          <span className="navbar__logo-mark">KS</span>
          <span className="navbar__logo-text">Krishna Sai</span>
        </button>

        <nav className="navbar__nav">
          <ul className="navbar__links">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  className={`navbar__link ${
                    activeSection === item.id ? "navbar__link--active" : ""
                  }`}
                  onClick={() => handleNavClick(item.id)}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <button
          className={`navbar__toggle ${isOpen ? "navbar__toggle--open" : ""}`}
          onClick={() => setIsOpen((open) => !open)}
          aria-label="Toggle navigation menu"
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div
        className={`navbar__mobile-menu ${
          isOpen ? "navbar__mobile-menu--visible" : ""
        }`}
      >
        <ul>
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                className={`navbar__link ${
                  activeSection === item.id ? "navbar__link--active" : ""
                }`}
                onClick={() => handleNavClick(item.id)}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
};

export default Navbar;


