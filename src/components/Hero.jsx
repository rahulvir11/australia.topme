// components/Hero.jsx
"use client";

import CountryButtons from "./CountryButtons";

export default function Hero({ onConnectClick, onPricingClick }) {
  
  return (
    <section className="pt-8  flex flex-col items-center gap-6 text-center">
      <div>
        <div className="inline-flex items-center gap-1.5 bg-[rgba(46,204,113,0.2)] px-3 py-1 rounded-full text-xs mb-5">
          <i className="fas fa-chart-line text-[#2ecc71]" />
          <span className="font-semibold">#1 SOLAR LEAD GENERATION COMPANY IN SOUTH AUSTRALIA</span>
        </div>
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl  font-extrabold bg-gradient-to-r from-white via-[#F5B041] to-[#2ecc71] bg-clip-text text-transparent max-w-5xl mx-auto ">
         Solar Lead Generation Company in South Australia That Delivers Real Customers
        </h1>
        <p className="text-[#d0e0d4] max-w-2xl mx-auto mt-5 text-sm sm:text-base px-3">
        We don’t just build websites — we generate high‑quality solar & battery leads. Trusted by solar businesses in Adelaide, Mount Gambier, Whyalla, Port Augusta and across SA.
        </p>
        <div className="flex gap-3 justify-center flex-wrap mt-5">
          <button onClick={onConnectClick} className="btn-primary">
            Get More Solar Leads Today
          </button>
          <button onClick={onPricingClick} className="btn-outline">
            View Lead Packages →
          </button>
        </div>
        <div id="statRow" className="flex justify-center gap-4 flex-wrap mt-6">
          <div className="stat-card">
            <div className="stat-number text-3xl md:text-4xl font-extrabold text-gold-gradient" data-target="1950">
              0
            </div>
            <div className="text-xs font-medium text-[#d0e0d4] tracking-wide mt-1">Leads Generated SA</div>
          </div>
          <div className="stat-card">
            <div className="stat-number text-3xl md:text-4xl font-extrabold text-gold-gradient" data-target="258">
              0
              <span className="text-xl">%</span>
            </div>
            <div className="text-xs font-medium text-[#d0e0d4] tracking-wide mt-1">Avg. ROI Increase</div>
          </div>
          <div className="stat-card">
            <div className="stat-number text-3xl md:text-4xl font-extrabold text-gold-gradient">SA</div>
            <div className="text-xs font-medium text-[#d0e0d4] tracking-wide mt-1">Statewide Reach</div>
          </div>
        </div>
      </div>
      <div className="w-full max-w-2xl bg-[rgba(5,15,10,0.55)] backdrop-blur-xl rounded-3xl p-5 text-center mx-2">
        <CountryButtons />
        <p className="mt-4 text-[#e0f0e6] text-sm">
          <i className="fas fa-globe mr-1" />
         Serving South Australia · Limited onboarding slots
        </p>
      </div>
    </section>
  );
}