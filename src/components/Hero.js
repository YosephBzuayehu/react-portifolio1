import React, { useEffect, useRef } from 'react';
import Typed from 'typed.js';

const Hero = () => {
  const typedRef = useRef(null);

  useEffect(() => {
    const options = {
      strings: [
        "Student",
        "Full-Stack Developer",
        "UI/UX Designer",
      ],
      typeSpeed: 100,
      backSpeed: 60,
      backDelay: 1000,
      loop: true,
      smartBackspace: true,
      showCursor: true,
    };

    const typed = new Typed(typedRef.current, options);

    return () => {
      typed.destroy();
    };
  }, []);

  return (
    <section className="hero" id="home">
      <div className="container">
        <div className="hero-content">
          <h2>Hello, my name is Yoseph-Buzuayehu</h2>
          <div className="typing-container">
            <h1>I am a <span className="typing" ref={typedRef}></span></h1>
          </div>
          <h3>
            I am a student in Debre Birhan University.
            Currently I am studying software engineering.<br />
            I have a passion to be a website Designer and
            I am working on it and any more.......
          </h3>
          <div className="hero-btns">
            <a href="#projects" className="btn">View My Work</a>
            <a href="#contact" className="btn btn-outline">Contact Me</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;