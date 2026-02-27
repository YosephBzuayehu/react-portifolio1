import React from 'react';

const About = () => {
  return (
    <section id="about">
      <div className="container">
        <div className="section-title">
          <h2>About Me</h2>
        </div>
        <div className="about-content">
          <div className="about-img">
            <img src={process.env.PUBLIC_URL + "/image/im.jpg"} alt="Yoseph Buzuayehu" />
          </div>
          <div className="about-text">
            <h3>Hello, I'm Yoseph Buzuayehu</h3>
            <p>
              I am a dedicated software engineering student at Debre
              Birhan University with a strong passion for web development
              and design. I'm constantly learning and improving my skills to
              become a proficient website designer and developer.
            </p>
            <p>
              My journey in software engineering has equipped me with
              knowledge in various programming languages and technologies.
              I enjoy creating innovative solutions to real-world
              problems through code.
            </p>
            <p>
              When I'm not coding, I enjoy exploring new technologies,
              contributing to open-source projects, and expanding my knowledge
              in the ever-evolving field of software development.
            </p>
            <a href="#contact" className="btn">Get In Touch</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;