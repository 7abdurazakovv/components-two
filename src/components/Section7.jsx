import React from "react";

function Section7() {
  const roadmap = [
    {
      step: "01",
      title: "Reja Tuzish",
      text: "Mijoz talablari o'rganiladi va loyiha uchun batafsil reja ishlab chiqiladi.",
    },
    {
      step: "02",
      title: "UI/UX Dizayn",
      text: "Zamonaviy va foydalanuvchi uchun qulay interfeys dizayni tayyorlanadi.",
    },
    {
      step: "03",
      title: "Dasturlash",
      text: "React, JavaScript va boshqa zamonaviy texnologiyalar yordamida loyiha ishlab chiqiladi.",
    },
    {
      step: "04",
      title: "Test Jarayoni",
      text: "Loyiha barcha qurilmalarda sinovdan o'tkaziladi va xatolar bartaraf etiladi.",
    },
    {
      step: "05",
      title: "Ishga Tushirish",
      text: "Tayyor loyiha serverga joylanadi va foydalanuvchilar uchun ishga tushiriladi.",
    },
    {
      step: "06",
      title: "Qo'llab-quvvatlash",
      text: "Loyiha ishga tushgandan keyin ham yangilanishlar va texnik yordam davom etadi.",
    },
  ];

  return (
    <section className="roadmap" id="roadmap">
      <div className="container">
        <div className="section-title">
          <span>ROADMAP</span>
          <h2>Bizning Ish Jarayonimiz</h2>
          <p>
            Har bir loyiha puxta reja asosida bosqichma-bosqich amalga
            oshiriladi.
          </p>
        </div>

        <div className="roadmap-grid">
          {roadmap.map((item, index) => (
            <div className="roadmap-card" key={index}>
              <div className="roadmap-number">{item.step}</div>

              <h3>{item.title}</h3>

              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Section7;