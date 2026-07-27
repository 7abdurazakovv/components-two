import React from "react";

function Section8() {
  const plans = [
    {
      name: "Basic",
      price: "$99",
      features: [
        "Landing Page",
        "Responsive Design",
        "1 Oylik Support",
        "SEO Basic",
      ],
    },
    {
      name: "Premium",
      price: "$299",
      popular: true,
      features: [
        "Multi Page Website",
        "Admin Panel",
        "Database",
        "3 Oylik Support",
        "SEO Pro",
      ],
    },
    {
      name: "Enterprise",
      price: "$599",
      features: [
        "Custom Web App",
        "API Integration",
        "Cloud Hosting",
        "6 Oylik Support",
        "24/7 Monitoring",
      ],
    },
  ];

  return (
    <section className="pricing" id="pricing">
      <div className="container">
        <div className="section-title">
          <span>PRICING</span>
          <h2>Bizning Tariflar</h2>
          <p>
            O'zingizga mos tarifni tanlang va loyihangizni biz bilan
            boshlang.
          </p>
        </div>

        <div className="pricing-grid">
          {plans.map((plan, index) => (
            <div
              className={`pricing-card ${plan.popular ? "active" : ""}`}
              key={index}
            >
              {plan.popular && (
                <div className="popular-badge">TOP</div>
              )}

              <h3>{plan.name}</h3>

              <h1>{plan.price}</h1>

              <ul>
                {plan.features.map((feature, i) => (
                  <li key={i}>✔ {feature}</li>
                ))}
              </ul>

              <button className="btn-primary">
                Tanlash
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Section8;