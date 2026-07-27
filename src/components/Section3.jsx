import React from "react";

function Section3() {
  const stats = [
    {
      number: "250+",
      title: "Loyihalar",
      desc: "Muvaffaqiyatli yakunlangan IT loyihalar",
    },
    {
      number: "120+",
      title: "Mijozlar",
      desc: "Doimiy hamkorlar va kompaniyalar",
    },
    {
      number: "15+",
      title: "Mutaxassis",
      desc: "Professional dasturchilar jamoasi",
    },
    {
      number: "99%",
      title: "Mamnunlik",
      desc: "Mijozlarimizning ishonchi va bahosi",
    },
  ];

  return (
    <section className="stats" id="stats">
      <div className="container">
        <div className="section-title">
          <span>STATISTIKA</span>
          <h2>Bizning Natijalarimiz</h2>
          <p>
            Har bir raqam ortida tajriba, sifat va mijozlar ishonchi turadi.
          </p>
        </div>

        <div className="stats-grid">
          {stats.map((item, index) => (
            <div className="stat-card" key={index}>
              <h3>{item.number}</h3>
              <h4>{item.title}</h4>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Section3;