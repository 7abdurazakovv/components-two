import React from "react";

function Section5() {
  const technologies = [
    { name: "React", level: "95%" },
    { name: "JavaScript", level: "92%" },
    { name: "HTML5", level: "100%" },
    { name: "CSS3", level: "98%" },
    { name: "Node.js", level: "88%" },
    { name: "MongoDB", level: "85%" },
    { name: "Git & GitHub", level: "95%" },
    { name: "Figma", level: "90%" },
  ];

  return (
    <section className="technologies" id="technologies">
      <div className="container">
        <div className="section-title">
          <span>TEXNOLOGIYALAR</span>
          <h2>Ishlatadigan Texnologiyalarimiz</h2>
          <p>
            Zamonaviy va ishonchli texnologiyalar yordamida sifatli
            dasturiy yechimlar ishlab chiqamiz.
          </p>
        </div>

        <div className="tech-grid">
          {technologies.map((tech, index) => (
            <div className="tech-card" key={index}>
              <div className="tech-header">
                <h3>{tech.name}</h3>
                <span>{tech.level}</span>
              </div>

              <div className="progress">
                <div
                  className="progress-fill"
                  style={{ width: tech.level }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Section5;