import React from 'react';

const Education = () => {
  const educationData = [
    {
      period: "2011 - 2018 G.C",
      title: "Primary School",
      description: "I completed the first five grades of my primary education at Afezez Primary School, and continued the remaining years at Alem Ketema Full Cycle Primary School, located in North Shewa, Amhara Region, Ethiopia. I successfully completed my primary education with outstanding results."
    },
    {
      period: "2019 - 2022 G.C",
      title: "Secondary School",
      description: "I attended Arbegnoch Secondary School for my secondary education and completed my preparatory studies at Alem Ketema Preparatory School, located in North Shewa, Amhara region, Ethiopia. I graduated from preparatory school with a strong performance in the University Entrance Examination."
    },
    {
      period: "2023 - Present",
      title: "Higher Education",
      description: "Currently, I'm a student at Debre Birhan University, Debre Birhan, Ethiopia. I have recently joined the Software Engineering Department and I am working hard to achieve it with better practical knowledge."
    }
  ];

  return (
    <section id="education" className="education">
      <div className="container">
        <div className="section-title">
          <h2>Education</h2>
        </div>
        <div className="education-container">
          {educationData.map((item, index) => (
            <div key={index} className="education-item">
              <div className="education-icon">
                <i className="fa fa-calendar"></i> {item.period}
              </div>
              <div className="education-content">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;