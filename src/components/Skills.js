import React, { useEffect, useState } from 'react';

const Skills = () => {
  const [animated, setAnimated] = useState(false);

  const skillsData = [
    { name: "HTML/CSS", icon: "fab fa-html5", level: 75, description: "Proficient in creating responsive and accessible web layouts" },
    { name: "JavaScript", icon: "fab fa-js", level: 60, description: "Experienced in building interactive web applications" },
    { name: "React", icon: "fab fa-react", level: 70, description: "Building modern user interfaces with React library" },
    { name: "Python", icon: "fab fa-python", level: 65, description: "Developing applications and scripts with Python" },
    { name: "Java", icon: "fab fa-java", level: 58, description: "Object-oriented programming and application development" },
    { name: "PHP", icon: "fab fa-php", level: 65, description: "Server-side scripting and web development" },
    { name: "Node.js", icon: "fa-brands fa-node-js", level: 68, description: "Server-side JavaScript runtime for web applications" },
    { name: "C++", icon: "fa-solid fa-code", level: 65, description: "Object-oriented programming and system development" },
    { name: "Laravel", icon: "fa-brands fa-laravel", level: 60, description: "Building robust backend applications with Laravel framework" },
    { name: "C#", icon: "fa-solid fa-code", level: 60, description: "Experienced in enterprise application development with C#" },
    { name: "Bootstrap", icon: "fa-brands fa-bootstrap", level: 75, description: "Quickly designing and customizing responsive mobile-first sites" },
    { name: "Database", icon: "fa-solid fa-database", level: 65, description: "Designing and managing relational and non-relational databases" }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const skillsSection = document.getElementById('skills');
      if (skillsSection) {
        const rect = skillsSection.getBoundingClientRect();
        if (rect.top <= window.innerHeight && rect.bottom >= 0) {
          setAnimated(true);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check on initial load

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="skills" id="skills">
      <div className="container">
        <div className="section-title">
          <h2>My Skills</h2>
        </div>
        <div className="skills-container">
          {skillsData.map((skill, index) => (
            <div key={index} className="skill-item">
              <div className="skill-icon">
                <i className={skill.icon}></i>
              </div>
              <h3>{skill.name}</h3>
              <p>{skill.description}</p>
              <div className="skill-bar-wrapper">
                <div className="skill-bar">
                  <div
                    className="skill-progress"
                    style={{ width: animated ? `${skill.level}%` : '0%' }}
                  ></div>
                </div>
                <span className="skill-percent">{skill.level}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;