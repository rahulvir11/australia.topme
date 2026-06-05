// components/ConnectModal.jsx
"use client";

import { useState, useEffect } from "react";

export default function ConnectModal({
  isOpen,
  onClose,
  selectedPlan,
  formData,
  setFormData,
  handleFormChange,
}) {
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.addEventListener("keydown", handleEsc);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const { company_name, email, phone } = formData;
    if (company_name && email && phone) {
      const res = fetch("https://api.achhesir.com/v1/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      res.then((response) => {
        if (response.ok) {
          alert(`Thanks ${company_name}! Your inquiry has been submitted.`);
        } else {
          alert("There was an error submitting your inquiry.");
        }
      });

      setFormData({
        company_name: "",
        email: "",
        phone: "",
        address: "",
        service_type: "Website Development",
        meta_data: {},
      });
      onClose();
    } else {
      alert("Please fill all fields.");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/85 backdrop-blur-xl flex items-center justify-center z-[10000] p-4">
      <div className="bg-[rgba(10,20,14,0.96] max-w-md w-full p-6 rounded-3xl border border-[#2ecc71] text-center relative">
        <button
          onClick={onClose}
          className="absolute top-3 right-4 text-2xl cursor-pointer text-[#F5B041] hover:text-white"
        >
          &times;
        </button>
        <h3 className="text-xl font-bold mb-2">Get More Solar & Battery Leads in SA</h3>
        <p className="text-[#F5B041] mb-2">
         Free lead audit & strategy session – reply within 2h.
        </p>
        {selectedPlan && (
            <p className="text-[#bfd9cc] mb-2">
              <span className="font-semibold text-[#2ecc71]">
                {selectedPlan.service}
              </span>
            
            </p>
        )}
        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="text"
            name="company_name"
            placeholder="Company name *"
            required
            value={formData?.company_name}
            onChange={handleFormChange}
            className="w-full p-3 bg-[#18261e] border border-[#2ecc71] rounded-full text-white text-sm focus:outline-none focus:ring-1 focus:ring-[#2ecc71]"
          />
          <input
            type="email"
            name="email"
            placeholder="Business email *"
            required
            value={formData?.email}
            onChange={handleFormChange}
            className="w-full p-3 bg-[#18261e] border border-[#2ecc71] rounded-full text-white text-sm focus:outline-none focus:ring-1 focus:ring-[#2ecc71]"
          />
          <input
            type="tel"
            name="phone"
            placeholder="WhatsApp number *"
            required
            value={formData?.phone}
            onChange={handleFormChange}
            className="w-full p-3 bg-[#18261e] border border-[#2ecc71] rounded-full text-white text-sm focus:outline-none focus:ring-1 focus:ring-[#2ecc71]"
          />
          <textarea
            name="address"
            placeholder="Address (optional)"
            value={formData.address}
            onChange={handleFormChange}
            rows="3"
            className="w-full p-3 bg-[#18261e] border border-[#2ecc71] rounded-lg text-white text-sm focus:outline-none focus:ring-1 focus:ring-[#2ecc71] resize-none"
          />
          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={() => {
                try {
                  const { company_name, email, phone, address } = formData;
                  if (company_name && phone) {
                    const message = `Hi, I'm interested in the ${formData?.service_type||""} - ${selectedPlan?.name || "your service"}.\n\n*Company:* ${company_name}\n*Email:* ${email}\n*Phone:* ${phone}${address ? `\n*Address:* ${address}` : ''}\n\nPlease contact me to discuss further.`;
                    const whatsappUrl = `https://wa.me/+917352267585?text=${encodeURIComponent(message)}`;
                    window.open(whatsappUrl, "_blank");
                  } else {
                    alert("Please fill company name and phone number.");
                  }
                } catch (error) {
                  alert("Error opening WhatsApp. Please try again.");
                }
              }}
              className="flex-1 bg-gradient-to-r from-[#25D366] to-[#128C7E] py-2.5 rounded-full font-bold text-white cursor-pointer transition hover:opacity-90"
            >
              <i className="fab fa-whatsapp mr-1.5" />
              WhatsApp
            </button>
            <button
              type="submit"
              className="flex-1 bg-gradient-to-r from-[#2ecc71] to-[#1f8a4c] py-2.5 rounded-full font-bold text-black cursor-pointer transition hover:opacity-90"
            >
              <i className="fas fa-paper-plane mr-1.5" />
              Send Inquiry
            </button>
          </div>
        </form>
        <p className="text-[10px] mt-3 text-[#bfd9cc]">
          We'll WhatsApp you to schedule a free consultation.
        </p>
      </div>
    </div>
  );
}
