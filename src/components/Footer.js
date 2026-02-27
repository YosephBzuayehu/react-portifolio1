import React, { useEffect, useState } from 'react';

const Footer = () => {
  const [currentYear, setCurrentYear] = useState('');

  useEffect(() => {
    setCurrentYear(new Date().getFullYear().toString());
  }, []);

  return (
    <footer>
      <div className="container">
        <div className="footer-content">
          <div className="footer-col">
            <h3>Yoseph Buzuayehu</h3>
            <p>Software Engineering student passionate about web development and design. Always learning and building new projects.</p>
            <div className="social-links">
              <a href="https://github.com/YosephBzuayehu" target="_blank" rel="noopener noreferrer"><i className="fab fa-github"></i></a>
              <a href="https://t.me/yoseph660" target="_blank" rel="noopener noreferrer"><i className="fab fa-telegram"></i></a>
              <a href="https://www.linkedin.com/in/yoseph-buzuayehu" target="_blank" rel="noopener noreferrer"><i className="fab fa-linkedin-in"></i></a>
              <a href="https://www.instagram.com/yosephh786/" target="_blank" rel="noopener noreferrer"><i className="fab fa-instagram"></i></a>
            </div>
          </div>
          <div className="footer-col">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#education">Education</a></li>
              <li><a href="#skills">Skills</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h3>Skills</h3>
            <ul className="footer-skills-list">
              <li><p>HTML/CSS</p></li>
              <li><p>JavaScript</p></li>
              <li><p>React</p></li>
              <li><p>Python</p></li>
              <li><p>Java</p></li>
              <li><p>Node.js</p></li>
            </ul>
          </div>
          <div className="footer-col">
            <div className="address">
              <h3>Contact Info</h3>
              <p><i className="fas fa-map-marker-alt"></i> Debre Birhan, Ethiopia</p>
              <p><i className="fas fa-envelope"></i> yoseph2719@gmail.com</p>
              <p><i className="fas fa-phone"></i> +251 9 61 74 18 06</p>
              <p><i className="fas fa-phone"></i> +251 9 51 52 91 44</p>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; <span id="year">{currentYear}</span> Yoseph Buzuayehu. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;