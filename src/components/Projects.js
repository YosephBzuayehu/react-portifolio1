import React from 'react';

const Projects = () => {
  const projectsData = [
    {
      image: process.env.PUBLIC_URL + "/image/yeshi.jpg",
      title: "Yeshi Fashion and Design",
      description: "A premium fashion and boutique website showcasing modern design collections and elegant apparel.",
      link: "https://yeshi-fashion.netlify.app"
    },
    {
      image: process.env.PUBLIC_URL + "/image/yite.jpg",
      title: "Yitbarek Architect and Stationary",
      description: "A professional website showcasing architectural design services and stationary sales with an elegant portfolio layout.",
      link: "https://yitbarek-architect.netlify.app"
    },
    {
      image: process.env.PUBLIC_URL + "/image/snake.jpg",
      title: "Snack (Browser Game)",
      description: "A fun and interactive snake game built with JavaScript and HTML5 Canvas.",
      link: "https://snake-game-yoseph.netlify.app"
    },
    {
      image: process.env.PUBLIC_URL + "/image/yared.jpg",
      title: "Yared Mobile and Accessory",
      description: "An e-commerce website for mobile phones and accessories with product listing and shopping features.",
      link: "https://yared-mobile.netlify.app"
    },
    {
      image: process.env.PUBLIC_URL + "/image/dbu.jpg",
      title: "Library Management System",
      description: "A comprehensive digital system for managing library resources, student records, and book transactions.",
      link: "https://libraryy-managment.netlify.app"
    },
    {
      image: process.env.PUBLIC_URL + "/image/tour.jpg",
      title: "Historical Tourism Management",
      description: "A platform for managing historical tourism sites and visitor information.",
      link: "#"
    }
  ];

  return (
    <section id="projects">
      <div className="container">
        <div className="section-title">
          <h2>My Projects</h2>
        </div>
        <div className="projects-container">
          {projectsData.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-img">
                <img src={project.image} alt={project.title} />
              </div>
              <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <a href={project.link}
                  target={project.link !== "#" ? "_blank" : undefined}
                  rel={project.link !== "#" ? "noopener noreferrer" : undefined}
                  className="btn"
                  onClick={(e) => {
                    if (project.link === "#") {
                      e.preventDefault();
                    }
                  }}
                >
                  {project.title.includes("Game") ? "Play Game" : "View Details"}
                </a>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;