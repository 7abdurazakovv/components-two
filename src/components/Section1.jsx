import React from "react";

function Section1() {
  return (
    <section className="hero" id="hero">
      <div className="container">
        <div className="hero-content">
          <span className="hero-tag">SYSTEM ONLINE</span>

          <h1>
            BUILD THE <span>FUTURE</span>
            <br />
            WITH CYBER TECHNOLOGY
          </h1>

          <p>
            Zamonaviy web ilovalar, sun'iy intellekt va cyber xavfsizlik
            yechimlarini yaratamiz. Biz bilan kelajakni bugundan boshlang.
          </p>

          <div className="hero-buttons">
            <button className="btn-primary">
              BOSHLASH
            </button>

            <button className="btn-secondary">
              LOYIHALAR
            </button>
          </div>

          <div className="hero-stats">
            <div className="stat">
              <h2>150+</h2>
              <span>Loyihalar</span>
            </div>

            <div className="stat">
              <h2>98%</h2>
              <span>Mijozlar</span>
            </div>

            <div className="stat">
              <h2>24/7</h2>
              <span>Qo'llab-quvvatlash</span>
            </div>
          </div>
        </div>

        <div className="hero-image">
          <div className="cyber-circle"></div>
          <div className="cyber-box">
            <h3>NEON CORE</h3>
            <p>AI • SECURITY • WEB • CLOUD</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Section1;