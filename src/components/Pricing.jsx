// components/Pricing.jsx
"use client";

import { useState } from "react";
import { Check } from 'lucide-react';

const pricingData = {
  web: [
    { name: "Solar Lead Site", price: "$2,490", features: ["5‑page high‑converting", "Quote forms", "Mobile optimised"], isCustom: false, btnText: "Select", primary: false },
    { name: "Growth Website", price: "$4,190", features: ["10+ pages", "Lead capture popups", "Speed optimisation"], isCustom: false, btnText: "Select", primary: true },
    { name: "Custom Web", price: "Let's talk", features: ["Bespoke design", "Complex integrations"], isCustom: true, btnText: "Contact", primary: false }
  ],
  seo: [
    { name: "Local SEO SA", price: "$990/mo", features: ["Google Business Profile", "5 location pages", "Monthly reporting"], isCustom: false, btnText: "Select", primary: false },
    { name: "Growth SEO", price: "$1,990/mo", features: ["10 pages SEO", "Competitor analysis", "2 blog posts/mo"], isCustom: false, btnText: "Select", primary: true },
    { name: "Authority SEO", price: "$3,200/mo", features: ["20+ pages", "Topic clusters", "4 blog posts/mo"], isCustom: false, btnText: "Select", primary: false }
  ],
  copywriter: [
    { name: "Starter Copy", price: "$490", features: ["5 pages web copy", "SEO-friendly", "Tone of voice guide"], isCustom: false, btnText: "Select", primary: false },
    { name: "Pro Copy", price: "$990", features: ["10 pages copy", "2 blog posts", "Conversion focus"], isCustom: false, btnText: "Select", primary: true },
    { name: "Authority Copy", price: "$1,990", features: ["20+ pages", "Brand storytelling", "4 blog posts"], isCustom: false, btnText: "Select", primary: false }
  ],
  leadgen: [
    { name: "Enterprise Lead Generation", price: "Custom", features: ["Full‑funnel lead system", "Dedicated account manager", "SEO + Google Ads integration", "Monthly lead reports & CRO"], isCustom: true, btnText: "Contact us", primary: true }
  ]
};

export default function Pricing({ onConnectClick }) {
  const [activeTab, setActiveTab] = useState("web");
  const tabs = [
    { id: "web", label: "Website Development", icon: "fa-laptop-code" },
    { id: "seo", label: "SEO Services", icon: "fa-chart-line" },
    { id: "copywriter", label: "Copywriting Services", icon: "fa-pen-fancy" },
    { id: "leadgen", label: "Enterprise Lead Generation", icon: "fa-users" },
  ];

  const currentData = pricingData[activeTab];

  return (
    <div id="pricing" className="my-12">
      <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-center bg-gradient-to-r from-white via-yellow-400 to-emerald-400 bg-clip-text text-transparent mb-2">
        Transparent Digital & Lead Generation Pricing (AUD)
      </h2>
      <p className="text-[#bfd9cc] max-w-2xl mx-auto text-center text-sm mb-6 px-3">
        Choose the plan that fits your solar business goals in South Australia.
      </p>

      {/* Tabs */}
      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
              activeTab === tab.id
                ? "bg-gradient-to-r from-[#2ecc71] to-[#1f8a4c] text-black"
                : "bg-[rgba(8,22,14,0.7)] text-[#E6EDE8] hover:bg-[rgba(46,204,113,0.3)]"
            }`}
          >
            <i className={`fas ${tab.icon} mr-1.5`} />
            {tab.label}
          </button>
        ))}
      </div>

      <div>
        <PricingSection
          plans={currentData}
          onSelect={(plan) => {
            const planData = {
              name: plan.name,
              price: plan.price,
              service: tabs.find(t => t.id === activeTab)?.label || activeTab,
              meta_plan_name: plan.name,
              meta_plan_price: plan.price
            };
            onConnectClick(planData);
          }}
        />
      </div>
    </div>
  );
}

const PricingSection = ({ plans, onSelect }) => (
  <div className="mb-10">
    <div className="relative">
      <div className="overflow-x-auto overflow-y-visible md:overflow-x-visible scrollbar-hide">
        <div className="flex gap-5 px-2 md:px-0 items-center justify-center">
          {plans.map((plan, idx) => (
            <div key={idx} className="w-[280px] md:w-auto flex-shrink-0">
              <PricingCard {...plan} onSelect={() => onSelect(plan)} />
            </div>
          ))}
        </div>
      </div>
      
      <div className="text-center text-xs text-gray-400 mt-2 md:hidden">
        ← Swipe to see more plans →
      </div>
    </div>
  </div>
);

const PricingCard = ({ name, price, features, isCustom, primary, onSelect }) => (
  <div className={`bg-black/30 backdrop-blur-md rounded-3xl p-6 border transition-all hover:-translate-y-1 h-full flex flex-col justify-between min-w-75 ${
    isCustom ? 'border-red-500/60' : 'border-emerald-500/30'
  } ${primary ? 'ring-2 ring-emerald-500' : ''}`}>
    <div>
      <h4 className="text-xl font-bold text-white mb-2">{name}</h4>
      <div className={`text-2xl font-black mb-4 ${isCustom ? 'text-red-400' : 'text-yellow-400'}`}>
        {price}
      </div>
      <ul className="space-y-2 mb-6">
        {features.map((feature, idx) => (
          <li key={idx} className="text-sm text-[#d0e0d4] flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-400" /> {feature}
          </li>
        ))}
      </ul>
    </div>
    <button 
      onClick={onSelect}
      className={`w-full py-2 rounded-full font-bold transition-all cursor-pointer ${
        primary 
          ? 'bg-gradient-to-r from-emerald-500 to-emerald-700 text-black hover:from-yellow-500 hover:to-orange-600' 
          : 'border-2 border-emerald-500 text-emerald-400 hover:bg-emerald-500 hover:text-black'
      }`}
    >
      {onSelect ? (isCustom ? 'Contact Us' : 'Select Plan') : 'Select'}
    </button>
  </div>
);