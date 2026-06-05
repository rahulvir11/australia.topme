// app/page.js
"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ConnectModal from "@/components/ConnectModal";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Pricing from "@/components/Pricing";
import BlogSection from "@/components/BlogSection";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import WhySolarSEO from "./WhySolarSEO";
import LeadGenSystem from "./LeadGenSystem";

export default function LandingPageContent() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const pricingRef = useRef(null);
  
  const serviceTypes = {
    web: "Website Development",
    seo: "SEO Services",
    copy: "Copywriting",
  };

  const [formData, setFormData] = useState({
    company_name: "",
    email: "",
    phone: "",
    address: "",
    service_type: "Website Development",
    meta_data: {},
  });

  const handleFormChange = (e) => {

    const { name, value } = e.target;
    if (name === "service_type") {
      setFormData((prev) => ({
        ...prev,
        [name]: serviceTypes[value] || value,
      }));
    } else if (name.startsWith("meta_")) {
      setFormData((prev) => ({
        ...prev,
        meta_data: { ...prev.meta_data, [name]: value },
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const scrollToPricing = useCallback(() => {
    pricingRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    // Trigger number animation when stats come into view
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const statNumbers = document.querySelectorAll(".stat-number");
            statNumbers.forEach((el) => {
              const target = parseInt(el.getAttribute("data-target"));
              if (isNaN(target)) return;
              let current = 0;
              const increment = target / 50;
              const updateNumber = () => {
                current += increment;
                if (current < target) {
                  el.innerText = Math.floor(current);
                  requestAnimationFrame(updateNumber);
                } else {
                  el.innerText = target;
                }
              };
              updateNumber();
            });
            observer.disconnect();
          }
        });
      },
      { threshold: 0.3 },
    );

    const statRow = document.getElementById("statRow");
    if (statRow) observer.observe(statRow);

    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen bg-radial-glow">
      <div className="fixed inset-0 bg-noise pointer-events-none z-0" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <Navbar onConnectClick={() => setIsModalOpen(true)} />
        <Hero
          onConnectClick={() => setIsModalOpen(true)}
          onPricingClick={scrollToPricing}
        />
        <Services />
        <LeadGenSystem />
       <WhySolarSEO />
        <section id="pricing" ref={pricingRef}>
          <Pricing
            onConnectClick={(plan) => {
              setSelectedPlan(plan);
              setFormData((prev) => ({
                ...prev,
                meta_data: {
                  ...prev.meta_data,
                  plan_name: plan.name,
                  plan_price: plan.price,
                  service_type: plan.service,
                },
                service_type: plan.service,
              }));
              setIsModalOpen(true);
            }}
            serviceTypes={serviceTypes}
          />
        </section>
         
        <FAQ />
        <CTA onConnectClick={() => {setIsModalOpen(true); setSelectedPlan(null); }} />
        <Footer />
      </div>
      <ConnectModal
          isOpen={isModalOpen}
          onClose={() => {setIsModalOpen(false); setSelectedPlan(null); }}
        selectedPlan={selectedPlan}
        formData={formData}
        setFormData={setFormData}
        handleFormChange={handleFormChange}
      />
    </div>
  );
}
