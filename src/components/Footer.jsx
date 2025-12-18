import React from "react";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__inner">
        <p>© {year} Krishna Sai. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;


