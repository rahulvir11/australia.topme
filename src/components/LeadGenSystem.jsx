// components/LeadGenSystem.jsx
import React from 'react';

export default function LeadGenSystem() {
  const processSteps = [
    {
      icon: "fa-search",
      title: "Keyword & Market Research",
      description: "Identify high‑value solar and battery searches in Adelaide, Mount Gambier, Whyalla.",
    },
    {
      icon: "fa-file-alt",
      title: "Landing Page Creation",
      description: "Dedicated, SEO‑optimised pages for solar quotes, battery storage, and commercial solar.",
    },
    {
      icon: "fa-magnet",
      title: "Conversion Funnels",
      description: "Optimised forms and call tracking to capture every lead.",
    },
    {
      icon: "fa-chart-bar",
      title: "Lead Delivery & Reporting",
      description: "Real‑time lead notifications and monthly performance dashboards.",
    },
  ];

  return (
    <div className=" p-5 md:p-8 my-8 mx-2">
      <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-center bg-gradient-to-r from-white via-yellow-400 to-emerald-400 bg-clip-text text-transparent mb-3">
        Lead Generation System for Solar & Battery Companies in South Australia
      </h2>
      <p className="text-[#d0e0d4] max-w-2xl mx-auto text-center text-sm mb-8 px-3">
        Our proven system delivers a steady stream of qualified leads from Adelaide to regional SA.
      </p>
      
      <div className="flex flex-col md:flex-row flex-wrap justify-center gap-4 mb-8">
        {processSteps.map((step, idx) => (
          <div key={idx} className="flex-1 min-w-[180px] bg-black/40 rounded-2xl p-5 text-center border border-emerald-500/20 hover:border-yellow-400/40 transition-all duration-300">
            <div className="w-14 h-14 mx-auto mb-3 bg-yellow-400/10 rounded-full flex items-center justify-center">
              <i className={`fas ${step.icon} text-2xl text-emerald-400`}></i>
            </div>
            <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
            <p className="text-[#d0e0d4] text-xs leading-relaxed">{step.description}</p>
          </div>
        ))}
      </div>
      
      <div className="text-center">
        <button className="connect-trigger bg-gradient-to-r from-yellow-500 to-orange-500 text-black font-extrabold py-3 px-6 rounded-full text-base inline-flex items-center gap-2 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-orange-500/40 cursor-pointer">
          <i className="fas fa-bolt"></i> Start Generating SA Solar Leads
        </button>
      </div>
    </div>
  );
}