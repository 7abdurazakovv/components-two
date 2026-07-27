import React from "react";

function Section6() {
  const projects = [
    {
      title: "Cyber Dashboard",
      category: "Web Application",
      image: "https://picsum.photos/500/300?random=1",
    },
    {
      title: "AI Assistant",
      category: "Artificial Intelligence",
      image: "https://picsum.photos/500/300?random=2",
    },
    {
      title: "E-Commerce",
      category: "Online Store",
      image: "https://picsum.photos/500/300?random=3",
    },
    {
      title: "Portfolio Website",
      category: "Frontend",
      image: "https://picsum.photos/500/300?random=4",
    },
    {
      title: "Finance App",
      category: "React Project",
      image: "https://picsum.photos/500/300?random=5",
    },
    {
      title: "Cyber Security",
      category: "Security",
      image: "https://picsum.photos/500/300?random=6",
    },
  ];

  return (
    <section className="portfolio" id="portfolio">
      <div className="container">
        <div className="section-title">
          <span>PORTFOLIO</span>
          <h2>So'nggi Loyihalarimiz</h2>
          <p>
            Biz yaratgan zamonaviy web ilovalar va dasturiy
            yechimlardan namunalar.
          </p>
        </div>

        <div className="portfolio-grid">
          {projects.map((project, index) => (
            <div className="portfolio-card" key={index}>
              <img src={project.image} alt={project.title} />

              <div className="portfolio-content">
                <span>{project.category}</span>

                <h3>{project.title}</h3>

                <button className="portfolio-btn">
                  Batafsil →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Section6;