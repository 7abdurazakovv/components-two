import React, { useState } from "react";

function Section4() {
  const [selectedService, setSelectedService] = useState(null);

  const services = [
    {
      title: "Web Development",
      icon: "💻",
      text: "React, Vite va zamonaviy texnologiyalar yordamida tezkor va responsive web saytlar yaratamiz.",
      description:
        "Biz React, Vite, JavaScript va Node.js texnologiyalaridan foydalanib zamonaviy web ilovalar yaratamiz. Saytlar SEO, tezkor yuklanish va barcha qurilmalarga moslashgan bo'ladi.",
    },
    {
      title: "UI / UX Design",
      icon: "🎨",
      text: "Foydalanuvchilar uchun qulay va zamonaviy interfeyslarni loyihalashtiramiz.",
      description:
        "Figma orqali professional dizayn tayyorlaymiz. Zamonaviy animatsiyalar, qulay navigatsiya va chiroyli interfeyslar yaratamiz.",
    },
    {
      title: "Cyber Security",
      icon: "🛡️",
      text: "Web ilovalaringizni zamonaviy xavfsizlik texnologiyalari bilan himoya qilamiz.",
      description:
        "SSL, JWT Authentication, ma'lumotlarni himoyalash va server xavfsizligini ta'minlaymiz.",
    },
    {
      title: "Cloud Services",
      icon: "☁️",
      text: "Cloud hosting, server va database tizimlarini sozlaymiz.",
      description:
        "AWS, Firebase, Vercel va boshqa Cloud platformalarda loyihalarni joylashtiramiz.",
    },
    {
      title: "AI Integration",
      icon: "🤖",
      text: "Sun'iy intellekt va chatbot tizimlarini loyihalaringizga ulaymiz.",
      description:
        "ChatGPT API, Gemini API va boshqa AI xizmatlarini web ilovalarga ulash imkoniyatini yaratamiz.",
    },
    {
      title: "24/7 Support",
      icon: "⚡",
      text: "Loyiha ishga tushgandan keyin ham doimiy texnik yordam beramiz.",
      description:
        "Server monitoring, xatolarni tuzatish va doimiy texnik qo'llab-quvvatlash xizmatini taqdim etamiz.",
    },
  ];

  if (selectedService) {
    return (
      <section className="services" id="services">
        <div className="container">

          <button
            className="back-btn"
            onClick={() => setSelectedService(null)}
          >
            ← Orqaga
          </button>

          <div className="service-detail">
            <div className="service-icon" style={{ fontSize: "70px" }}>
              {selectedService.icon}
            </div>

            <h2>{selectedService.title}</h2>

            <p>{selectedService.description}</p>
          </div>

        </div>
      </section>
    );
  }

  return (
    <section className="services" id="services">
      <div className="container">

        <div className="section-title">
          <span>XIZMATLAR</span>
          <h2>Biz Nimalarni Taklif Qilamiz?</h2>
          <p>
            Zamonaviy texnologiyalar asosida biznesingiz uchun eng yaxshi
            yechimlarni yaratamiz.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div className="service-card" key={index}>

              <div className="service-icon">{service.icon}</div>

              <h3>{service.title}</h3>

              <p>{service.text}</p>

              <button
                className="service-btn"
                onClick={() => setSelectedService(service)}
              >
                Batafsil →
              </button>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Section4;