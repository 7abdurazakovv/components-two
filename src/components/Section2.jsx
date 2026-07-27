import React from "react";

function Section2() {
  return (
    <section className="about" id="about">
      <div className="container">
        <div className="about-left">
          <span className="section-tag">ABOUT US</span>

          <h2>
            Biz <span>Innovatsion</span> yechimlar yaratamiz
          </h2>

          <p>
            Biz zamonaviy web dasturlar, mobil ilovalar va sun'iy intellekt
            asosidagi tizimlarni ishlab chiqamiz. Har bir loyiha tezkorlik,
            xavfsizlik va sifat asosida yaratiladi.
          </p>

          <div className="about-list">
            <div className="about-item">
              <span>✔</span>
              <p>Professional React Development</p>
            </div>

            <div className="about-item">
              <span>✔</span>
              <p>Responsive UI/UX Design</p>
            </div>

            <div className="about-item">
              <span>✔</span>
              <p>Cyber Security Solutions</p>
            </div>

            <div className="about-item">
              <span>✔</span>
              <p>Cloud & AI Integration</p>
            </div>
          </div>

          <button className="btn-primary">
            Batafsil
          </button>
        </div>

        <div className="about-right">
          <div className="about-card">
            <h3>10+</h3>
            <p>Yillik tajriba</p>
          </div>

          <div className="about-card">
            <h3>150+</h3>
            <p>Muvaffaqiyatli loyihalar</p>
          </div>

          <div className="about-card">
            <h3>98%</h3>
            <p>Mamnun mijozlar</p>
          </div>

          <div className="about-card">
            <h3>24/7</h3>
            <p>Texnik yordam</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Section2;