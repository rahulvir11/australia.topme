// components/Services.jsx
import React from 'react';

export default function Services() {
  const services = [
    {
      icon: "fa-users",
      title: "Solar Lead Generation",
      description: "We deliver exclusive, high‑intent solar and battery leads across South Australia. We don't just build websites — we generate high‑quality solar & battery leads.",
    },
    {
      icon: "fa-chart-line",
      title: "SEO for Solar Companies",
      description: "Dominate Google for 'solar leads Adelaide', 'battery storage SA', and more.",
    },
    {
      icon: "fa-laptop-code",
      title: "High‑Converting Websites",
      description: "Custom websites designed to turn visitors into qualified leads and phone calls.",
    },
    {
      icon: "fa-pen-fancy",
      title: "Conversion Copywriting",
      description: "Persuasive copy that sells solar and battery solutions in the SA market.",
    },
  ];

  return (
    <div className="my-12">
      <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-center bg-gradient-to-r from-white via-yellow-400 to-emerald-400 bg-clip-text text-transparent mb-2">
        Our Core Services
      </h2>
      <p className="text-[#bfd9cc] max-w-2xl mx-auto text-center text-sm mb-6 px-3">
        One partner for solar lead generation, SEO & high‑converting websites in SA.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-6 px-2">
        {services.map((service, idx) => (
          <div
            key={idx}
            className="bg-black/30 backdrop-blur-md rounded-3xl p-5 border border-emerald-500/30 transition-all duration-300 hover:-translate-y-1 hover:border-yellow-400/50 hover:shadow-lg hover:shadow-yellow-400/20"
          >
            <div className="text-3xl text-yellow-400 mb-3">
              <i className={`fas ${service.icon}`}></i>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
            <p className="text-[#d0e0d4] text-sm leading-relaxed">{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}