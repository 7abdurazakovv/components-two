import React from "react";

function Section9() {
  const faqs = [
    {
      question: "Loyiha qancha vaqtda tayyor bo'ladi?",
      answer:
        "Loyihaning murakkabligiga qarab odatda 7–30 kun ichida tayyorlanadi.",
    },
    {
      question: "Sayt telefon va planshetlarda ishlaydimi?",
      answer:
        "Ha. Barcha loyihalarimiz to'liq responsive bo'lib, barcha qurilmalarda mukammal ishlaydi.",
    },
    {
      question: "Loyiha tugagandan keyin support bormi?",
      answer:
        "Ha. Tanlangan tarifga qarab 1 oydan 6 oygacha bepul texnik yordam beriladi.",
    },
    {
      question: "Qanday texnologiyalardan foydalanasiz?",
      answer:
        "React, JavaScript, HTML5, CSS3, Node.js, Express, MongoDB va boshqa zamonaviy texnologiyalardan foydalanamiz.",
    },
    {
      question: "To'lov qanday amalga oshiriladi?",
      answer:
        "To'lov loyiha boshlanishidan oldin va yakunlangandan so'ng kelishilgan tartibda amalga oshiriladi.",
    },
    {
      question: "Portfolio yoki demo ko'rish mumkinmi?",
      answer:
        "Albatta. Biz yaratgan loyihalar va demolarni portfolio bo'limida ko'rishingiz mumkin.",
    },
  ];

  return (
    <section className="faq" id="faq">
      <div className="container">
        <div className="section-title">
          <span>FAQ</span>
          <h2>Ko'p Beriladigan Savollar</h2>
          <p>
            Mijozlarimiz tomonidan eng ko'p beriladigan savollarga javoblar.
          </p>
        </div>

        <div className="faq-grid">
          {faqs.map((faq, index) => (
            <div className="faq-card" key={index}>
              <h3>{faq.question}</h3>
              <p>{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Section9;