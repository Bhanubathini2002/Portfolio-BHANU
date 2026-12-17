import React from "react";
import "../assets/styles/Footer.scss";

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-row">
        <span>© {new Date().getFullYear()} Bhanu Prakash Bathini</span>
        <span>
          <a href="https://slrblabs.com" target="_blank" rel="noreferrer">SLRB Labs</a>
          {" · "}
          <a href="https://explorejobs.tech" target="_blank" rel="noreferrer">Explorejobs</a>
          {" · "}
          <a href="https://www.linkedin.com/in/bhanu-prakash-1106151b5" target="_blank" rel="noreferrer">LinkedIn</a>
        </span>
      </div>
    </footer>
  );
}

export default Footer;
